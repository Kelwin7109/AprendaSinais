import React, { useEffect, useState } from 'react';
import { apiRequest } from '../lib/api.js';

export default function ResetPasswordPage() {
  const [token] = useState(() => new URLSearchParams(window.location.search).get('token') || '');
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    window.history.replaceState({}, '', window.location.pathname);
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    if (password !== confirmation) {
      setMessage('As senhas não coincidem.');
      return;
    }

    setIsSubmitting(true);
    setMessage('');
    try {
      const result = await apiRequest('/usuarios/redefinir-senha', {
        method: 'POST',
        body: { token, novaSenha: password },
      });
      setMessage(result.mensagem);
      setCompleted(true);
    } catch (error) {
      setMessage(error.message || 'Não foi possível redefinir a senha. Solicite um novo link.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12">
      <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8">
        <p className="text-sm font-bold uppercase tracking-wide text-blue-700">Aprenda Sinais</p>
        <h1 className="mt-3 text-2xl font-black text-slate-900">Criar nova senha</h1>
        <p className="mt-2 text-sm text-slate-600">Escolha uma senha nova com pelo menos 8 caracteres.</p>

        {!token ? (
          <p className="mt-6 rounded-xl bg-amber-50 p-4 text-sm text-amber-900">Este link está incompleto. Solicite uma nova recuperação pelo login.</p>
        ) : completed ? (
          <div className="mt-6 space-y-4">
            <p role="status" className="rounded-xl bg-emerald-50 p-4 text-sm text-emerald-900">{message}</p>
            <button type="button" onClick={() => window.navigateTo?.('login')} className="w-full rounded-xl bg-blue-700 px-4 py-3 font-bold text-white hover:bg-blue-800">Voltar para entrar</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <label className="block text-sm font-semibold text-slate-700">
              Nova senha
              <input type="password" autoComplete="new-password" minLength={8} maxLength={72} required value={password} onChange={(event) => setPassword(event.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100" />
            </label>
            <label className="block text-sm font-semibold text-slate-700">
              Confirmar nova senha
              <input type="password" autoComplete="new-password" minLength={8} maxLength={72} required value={confirmation} onChange={(event) => setConfirmation(event.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100" />
            </label>
            {message && <p role="alert" className="rounded-xl bg-rose-50 p-3 text-sm text-rose-800">{message}</p>}
            <button type="submit" disabled={isSubmitting} className="w-full rounded-xl bg-blue-700 px-4 py-3 font-bold text-white hover:bg-blue-800 disabled:cursor-wait disabled:opacity-60">{isSubmitting ? 'Salvando...' : 'Redefinir senha'}</button>
          </form>
        )}
      </section>
    </main>
  );
}
