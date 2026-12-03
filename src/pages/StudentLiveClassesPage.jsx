import React, { useCallback, useEffect, useState } from 'react';
import { ArrowLeft, CalendarDays, CheckCircle2, Clock3, ExternalLink, Users, Video } from 'lucide-react';
import { apiRequest } from '../lib/api.js';

function formatDate(value) {
  return new Date(value).toLocaleString('pt-BR', {
    weekday: 'long', day: '2-digit', month: 'long', hour: '2-digit', minute: '2-digit',
  });
}

export default function StudentLiveClassesPage() {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pendingId, setPendingId] = useState(null);
  const [error, setError] = useState('');

  const loadClasses = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const result = await apiRequest('/aulas');
      setClasses(Array.isArray(result) ? result : []);
    } catch (requestError) {
      setError(requestError.message || 'Não foi possível carregar as aulas.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadClasses(); }, [loadClasses]);
  useEffect(() => { window.initializeLiveClasses?.(); }, []);

  async function changeEnrollment(liveClass) {
    setPendingId(liveClass.id);
    setError('');
    try {
      await apiRequest(`/aulas/${liveClass.id}/inscricoes`, {
        method: liveClass.inscrito ? 'DELETE' : 'POST',
      });
      await loadClasses();
      window.showToast?.(liveClass.inscrito ? 'Inscrição cancelada.' : 'Inscrição confirmada! O link do Meet está liberado.', 'success');
    } catch (requestError) {
      setError(requestError.message || 'Não foi possível atualizar sua inscrição.');
    } finally {
      setPendingId(null);
    }
  }

  return (
    <main className="mx-auto w-full max-w-5xl space-y-6 p-4 sm:p-8">
      <button type="button" onClick={() => window.navigateTo?.('dashboard')} className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 shadow-sm transition hover:bg-slate-50">
        <ArrowLeft aria-hidden="true" className="h-4 w-4" />
        Voltar ao painel
      </button>
      <header className="rounded-3xl bg-gradient-to-r from-brand-950 to-brand-700 p-6 text-white shadow-lg sm:p-8">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-200">Aprendizado ao vivo</p>
        <h1 className="mt-2 text-2xl font-black sm:text-3xl">Aulas online</h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-brand-100">Inscreva-se para reservar sua vaga. Depois da inscrição, o link da sala do Google Meet fica disponível aqui.</p>
      </header>

      {error && <p role="alert" className="rounded-xl bg-rose-50 p-4 text-sm text-rose-800">{error}</p>}
      {loading ? <p className="rounded-2xl bg-white p-6 text-sm text-slate-600">Carregando aulas…</p> : classes.length === 0 ? <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-sm text-slate-600">Ainda não há aulas abertas para inscrição.</p> : (
        <div className="grid gap-4 md:grid-cols-2">
          {classes.map((liveClass) => (
            <article key={liveClass.id} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-start justify-between gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-700"><Video aria-hidden="true" /></span>{liveClass.inscrito && <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-[10px] font-black uppercase text-emerald-800"><CheckCircle2 aria-hidden="true" className="h-3.5 w-3.5" />Inscrito</span>}</div>
              <h2 className="mt-4 text-lg font-black text-slate-900">{liveClass.titulo}</h2>
              <p className="mt-1 text-sm text-slate-600">Professor(a): {liveClass.professor}</p>
              {liveClass.descricao && <p className="mt-3 text-sm leading-relaxed text-slate-600">{liveClass.descricao}</p>}
              <div className="mt-4 space-y-2 text-xs text-slate-600">
                <p className="flex items-center gap-2"><CalendarDays aria-hidden="true" className="h-4 w-4 text-brand-600" />{formatDate(liveClass.inicioEm)}</p>
                <p className="flex items-center gap-2"><Clock3 aria-hidden="true" className="h-4 w-4 text-brand-600" />{liveClass.duracaoMinutos} minutos</p>
                {liveClass.vagasDisponiveis != null && <p className="flex items-center gap-2"><Users aria-hidden="true" className="h-4 w-4 text-brand-600" />{liveClass.vagasDisponiveis} vagas disponíveis</p>}
              </div>
              <div className="mt-auto flex flex-col gap-2 pt-5">
                {liveClass.inscrito && liveClass.meetUrl && <a href={liveClass.meetUrl} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white hover:bg-emerald-700">Entrar no Google Meet<ExternalLink aria-hidden="true" className="h-4 w-4" /></a>}
                <button type="button" disabled={pendingId === liveClass.id || (liveClass.vagasDisponiveis === 0 && !liveClass.inscrito)} onClick={() => changeEnrollment(liveClass)} className={`rounded-xl px-4 py-3 text-sm font-bold transition disabled:cursor-not-allowed disabled:opacity-50 ${liveClass.inscrito ? 'border border-rose-200 text-rose-700 hover:bg-rose-50' : 'bg-brand-700 text-white hover:bg-brand-800'}`}>
                  {pendingId === liveClass.id ? 'Salvando…' : liveClass.inscrito ? 'Cancelar inscrição' : liveClass.vagasDisponiveis === 0 ? 'Turma lotada' : 'Inscrever-se na aula'}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 px-5 py-4"><h2 className="font-black text-slate-900">Minhas presenças</h2><p className="mt-1 text-xs text-slate-500">Histórico de participação registrado na plataforma.</p></div>
        <div className="overflow-x-auto"><table className="w-full min-w-[520px] text-left text-xs"><thead className="bg-slate-50 text-[10px] uppercase tracking-wide text-slate-500"><tr><th className="p-3">Aula</th><th className="p-3">Entrada</th><th className="p-3">Duração</th></tr></thead><tbody id="live-attendance-summary-body" className="divide-y divide-slate-100"><tr><td colSpan="3" className="p-3 text-center text-slate-500">Carregando presenças…</td></tr></tbody></table></div>
      </section>
    </main>
  );
}
