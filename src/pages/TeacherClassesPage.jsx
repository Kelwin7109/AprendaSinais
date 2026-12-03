import React, { useCallback, useEffect, useState } from 'react';
import { ArrowLeft, CalendarPlus, Check, Clock3, ExternalLink, Pencil, Users, Video, X } from 'lucide-react';
import { apiRequest } from '../lib/api.js';

const blankForm = { titulo: '', descricao: '', inicioEm: '', duracaoMinutos: '60', capacidade: '', meetUrl: '' };

function toLocalDateTime(value) {
  if (!value) return '';
  const date = new Date(value);
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 16);
}

function formatClassDate(value) {
  return new Date(value).toLocaleString('pt-BR', {
    weekday: 'long', day: '2-digit', month: 'long', hour: '2-digit', minute: '2-digit',
  });
}

function validateMeetUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && url.hostname === 'meet.google.com';
  } catch {
    return false;
  }
}

export default function TeacherClassesPage() {
  const [classes, setClasses] = useState([]);
  const [form, setForm] = useState(blankForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [expandedClassId, setExpandedClassId] = useState(null);
  const [enrollments, setEnrollments] = useState([]);
  const [attendanceBusyId, setAttendanceBusyId] = useState(null);

  const loadClasses = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const result = await apiRequest('/aulas?incluirInativas=true');
      setClasses(Array.isArray(result) ? result : []);
    } catch (requestError) {
      setError(requestError.message || 'Não foi possível carregar as aulas.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadClasses(); }, [loadClasses]);

  function startEditing(liveClass) {
    setEditingId(liveClass.id);
    setForm({
      titulo: liveClass.titulo || '',
      descricao: liveClass.descricao || '',
      inicioEm: toLocalDateTime(liveClass.inicioEm),
      duracaoMinutos: String(liveClass.duracaoMinutos || 60),
      capacidade: liveClass.capacidade == null ? '' : String(liveClass.capacidade),
      meetUrl: liveClass.meetUrl || '',
    });
    setError('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function clearForm() {
    setEditingId(null);
    setForm(blankForm);
    setError('');
  }

  async function saveClass(event) {
    event.preventDefault();
    if (!validateMeetUrl(form.meetUrl.trim())) {
      setError('Informe um link válido do Google Meet (https://meet.google.com/...).');
      return;
    }
    const startsAt = new Date(form.inicioEm);
    if (Number.isNaN(startsAt.getTime()) || startsAt <= new Date()) {
      setError('Escolha uma data e um horário no futuro.');
      return;
    }

    setSaving(true);
    setError('');
    try {
      const body = {
        titulo: form.titulo.trim(),
        descricao: form.descricao.trim(),
        inicioEm: startsAt.toISOString(),
        duracaoMinutos: Number(form.duracaoMinutos),
        capacidade: form.capacidade ? Number(form.capacidade) : null,
        meetUrl: form.meetUrl.trim(),
      };
      await apiRequest(editingId ? `/aulas/${editingId}` : '/aulas', {
        method: editingId ? 'PATCH' : 'POST', body,
      });
      clearForm();
      await loadClasses();
      window.showToast?.(editingId ? 'Aula atualizada.' : 'Aula agendada.', 'success');
    } catch (requestError) {
      setError(requestError.message || 'Não foi possível salvar esta aula.');
    } finally {
      setSaving(false);
    }
  }

  async function cancelClass(liveClass) {
    if (!window.confirm(`Cancelar a aula “${liveClass.titulo}”?`)) return;
    setError('');
    try {
      await apiRequest(`/aulas/${liveClass.id}`, { method: 'PATCH', body: { ativa: false } });
      await loadClasses();
      window.showToast?.('Aula cancelada.', 'success');
    } catch (requestError) {
      setError(requestError.message || 'Não foi possível cancelar esta aula.');
    }
  }

  async function toggleEnrollments(liveClass) {
    if (expandedClassId === liveClass.id) {
      setExpandedClassId(null);
      return;
    }
    setExpandedClassId(liveClass.id);
    setEnrollments([]);
    try {
      const result = await apiRequest(`/aulas/${liveClass.id}/inscricoes`);
      setEnrollments(Array.isArray(result) ? result : []);
    } catch (requestError) {
      setError(requestError.message || 'Não foi possível carregar os alunos inscritos.');
    }
  }

  async function markAttendance(liveClass, student, presente) {
    setAttendanceBusyId(student.alunoId);
    try {
      await apiRequest(`/aulas/${liveClass.id}/inscricoes/${student.alunoId}`, {
        method: 'PATCH', body: { presente },
      });
      setEnrollments((current) => current.map((item) => item.alunoId === student.alunoId ? { ...item, presente } : item));
    } catch (requestError) {
      setError(requestError.message || 'Não foi possível salvar a chamada.');
    } finally {
      setAttendanceBusyId(null);
    }
  }

  const isProfessor = window.aprendaSinaisGetUserRole?.() === 'professor';
  if (!isProfessor) {
    return <main className="mx-auto max-w-3xl p-6"><div role="alert" className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-amber-950">Este painel está disponível somente para contas de professor.</div></main>;
  }

  return (
    <main className="mx-auto w-full max-w-5xl space-y-7 p-4 sm:p-8">
      <header className="rounded-3xl bg-gradient-to-r from-brand-950 to-brand-700 p-6 text-white shadow-lg sm:p-8">
        <button type="button" onClick={() => window.navigateTo?.('dashboard')} className="mb-5 inline-flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2 text-xs font-bold text-white hover:bg-white/20"><ArrowLeft aria-hidden="true" className="h-4 w-4" />Voltar ao painel</button>
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-200">Área do professor</p>
        <h1 className="mt-2 text-2xl font-black sm:text-3xl">Agenda de aulas online</h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-brand-100">Agende os encontros, cole o link do Google Meet e os alunos receberão o aviso no site perto do horário da aula.</p>
      </header>

      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
        <div className="mb-5 flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-700"><CalendarPlus aria-hidden="true" /></span>
          <div><h2 className="text-lg font-black text-slate-900">{editingId ? 'Editar aula' : 'Agendar uma aula'}</h2><p className="text-sm text-slate-600">Os campos marcados com * são obrigatórios.</p></div>
        </div>

        <form onSubmit={saveClass} className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-1.5 text-sm font-semibold text-slate-700">Nome da aula *<input required maxLength={140} value={form.titulo} onChange={(event) => setForm({ ...form, titulo: event.target.value })} className="w-full rounded-xl border border-slate-300 px-3.5 py-3 font-normal focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100" placeholder="Ex.: Prática de conversação" /></label>
          <label className="space-y-1.5 text-sm font-semibold text-slate-700">Data e horário *<input required type="datetime-local" min={toLocalDateTime(new Date())} value={form.inicioEm} onChange={(event) => setForm({ ...form, inicioEm: event.target.value })} className="w-full rounded-xl border border-slate-300 px-3.5 py-3 font-normal focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100" /></label>
          <label className="space-y-1.5 text-sm font-semibold text-slate-700">Duração em minutos *<input required type="number" min="15" max="240" step="15" value={form.duracaoMinutos} onChange={(event) => setForm({ ...form, duracaoMinutos: event.target.value })} className="w-full rounded-xl border border-slate-300 px-3.5 py-3 font-normal focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100" /></label>
          <label className="space-y-1.5 text-sm font-semibold text-slate-700">Vagas (opcional)<input type="number" min="1" max="500" value={form.capacidade} onChange={(event) => setForm({ ...form, capacidade: event.target.value })} className="w-full rounded-xl border border-slate-300 px-3.5 py-3 font-normal focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100" placeholder="Sem limite" /></label>
          <label className="space-y-1.5 text-sm font-semibold text-slate-700 sm:col-span-2">Link da sala do Google Meet *<input required type="url" value={form.meetUrl} onChange={(event) => setForm({ ...form, meetUrl: event.target.value })} className="w-full rounded-xl border border-slate-300 px-3.5 py-3 font-normal focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100" placeholder="https://meet.google.com/abc-defg-hij" /><span className="block text-xs font-normal text-slate-500">Crie a reunião no Google Meet e cole o link aqui.</span></label>
          <label className="space-y-1.5 text-sm font-semibold text-slate-700 sm:col-span-2">Descrição (opcional)<textarea maxLength={1000} rows={3} value={form.descricao} onChange={(event) => setForm({ ...form, descricao: event.target.value })} className="w-full resize-y rounded-xl border border-slate-300 px-3.5 py-3 font-normal focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100" placeholder="Conte aos alunos o que será praticado." /></label>
          {error && <p role="alert" className="rounded-xl bg-rose-50 p-3 text-sm text-rose-800 sm:col-span-2">{error}</p>}
          <div className="flex flex-wrap gap-3 sm:col-span-2">
            <button disabled={saving} className="rounded-xl bg-brand-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-brand-800 disabled:opacity-60">{saving ? 'Salvando…' : editingId ? 'Salvar alterações' : 'Agendar aula'}</button>
            {editingId && <button type="button" onClick={clearForm} className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"><X aria-hidden="true" className="h-4 w-4" />Cancelar edição</button>}
          </div>
        </form>
      </section>

      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4"><div><h2 className="text-xl font-black text-slate-900">Aulas cadastradas</h2><p className="mt-1 text-sm text-slate-600">Você pode alterar horário, link ou cancelar um encontro.</p></div><button type="button" onClick={loadClasses} className="text-sm font-bold text-brand-700 hover:underline">Atualizar lista</button></div>
        {loading ? <p className="rounded-2xl bg-white p-6 text-sm text-slate-600">Carregando agenda…</p> : classes.length === 0 ? <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-sm text-slate-600">Nenhuma aula cadastrada ainda.</p> : (
          <div className="space-y-3">{classes.map((liveClass) => (
            <article key={liveClass.id} className={`rounded-2xl border bg-white p-5 shadow-sm ${liveClass.ativa ? 'border-slate-200' : 'border-slate-200 opacity-70'}`}>
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><h3 className="font-bold text-slate-900">{liveClass.titulo}</h3><span className={`rounded-full px-2.5 py-1 text-[10px] font-black uppercase ${liveClass.ativa ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'}`}>{liveClass.ativa ? 'Agendada' : 'Cancelada'}</span></div><p className="mt-2 flex items-center gap-2 text-sm text-slate-600"><Clock3 aria-hidden="true" className="h-4 w-4" />{formatClassDate(liveClass.inicioEm)} · {liveClass.duracaoMinutos} min{liveClass.capacidade ? ` · ${liveClass.inscritosCount || 0}/${liveClass.capacidade} alunos` : ''}</p>{liveClass.descricao && <p className="mt-2 text-sm text-slate-600">{liveClass.descricao}</p>}<a href={liveClass.meetUrl} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 hover:underline"><Video aria-hidden="true" className="h-4 w-4" />Abrir Meet<ExternalLink aria-hidden="true" className="h-3.5 w-3.5" /></a></div>
                <div className="flex shrink-0 flex-wrap gap-2"><button type="button" onClick={() => toggleEnrollments(liveClass)} className="inline-flex items-center gap-1.5 rounded-lg border border-brand-200 px-3 py-2 text-xs font-bold text-brand-800 hover:bg-brand-50"><Users aria-hidden="true" className="h-3.5 w-3.5" />Inscritos / chamada</button><button type="button" onClick={() => startEditing(liveClass)} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"><Pencil aria-hidden="true" className="h-3.5 w-3.5" />Editar</button>{liveClass.ativa && <button type="button" onClick={() => cancelClass(liveClass)} className="rounded-lg border border-rose-200 px-3 py-2 text-xs font-bold text-rose-700 hover:bg-rose-50">Cancelar aula</button>}</div>
              </div>
              {expandedClassId === liveClass.id && <div className="mt-5 border-t border-slate-100 pt-4"><h4 className="mb-3 text-sm font-black text-slate-800">Alunos inscritos e chamada</h4>{enrollments.length === 0 ? <p className="text-sm text-slate-500">Ainda não há alunos inscritos.</p> : <ul className="divide-y divide-slate-100">{enrollments.map((student) => <li key={student.alunoId} className="flex flex-col justify-between gap-3 py-3 sm:flex-row sm:items-center"><div><p className="text-sm font-bold text-slate-800">{student.nome}</p><p className="text-xs text-slate-500">{student.email}</p></div><button type="button" disabled={attendanceBusyId === student.alunoId} onClick={() => markAttendance(liveClass, student, !student.presente)} className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold disabled:opacity-50 ${student.presente ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}><Check aria-hidden="true" className="h-3.5 w-3.5" />{student.presente ? 'Presente · alterar para falta' : 'Marcar presença'}</button></li>)}</ul>}</div>}
            </article>
          ))}</div>
        )}
      </section>
    </main>
  );
}
