import React, { useEffect, useState } from 'react';
import { BellRing, X } from 'lucide-react';
import { getLiveClassReminder } from '../data/liveClasses.js';
import { apiRequest } from '../lib/api.js';

const UPDATE_INTERVAL_MS = 30_000;

export default function LiveClassReminder() {
  const [now, setNow] = useState(() => new Date());
  const [dismissedOccurrenceId, setDismissedOccurrenceId] = useState(null);
  const [scheduledClasses, setScheduledClasses] = useState([]);

  useEffect(() => {
    let active = true;
    const refresh = async () => {
      setNow(new Date());
      if (!window.aprendaApi?.getAccessToken()) {
        if (active) setScheduledClasses([]);
        return;
      }
      if (active) setScheduledClasses([]);
      try {
        const result = await apiRequest('/aulas');
        if (active && Array.isArray(result)) setScheduledClasses(result);
      } catch {
        if (active) setScheduledClasses([]);
      }
    };
    refresh();
    const timer = window.setInterval(refresh, UPDATE_INTERVAL_MS);
    window.addEventListener('aprenda-sinais:navigate', refresh);
    return () => {
      active = false;
      window.clearInterval(timer);
      window.removeEventListener('aprenda-sinais:navigate', refresh);
    };
  }, []);

  const liveClass = getLiveClassReminder(now, scheduledClasses);
  if (!liveClass || liveClass.occurrenceId === dismissedOccurrenceId) return null;

  const isLive = now >= liveClass.startsAt;
  const minutesUntilStart = Math.max(1, Math.ceil((liveClass.startsAt - now) / 60_000));

  function enterRoom() {
    if (!window.aprendaSinaisIsAuthenticated?.()) {
      window.navigateTo?.('login');
      return;
    }

    setDismissedOccurrenceId(liveClass.occurrenceId);
    window.navigateTo?.('aulas-aovivo');
    if (liveClass.meetUrl) {
      window.open(liveClass.meetUrl, '_blank', 'noopener,noreferrer');
    } else {
      window.openLiveRoom?.(liveClass.title, liveClass.teacher);
    }
  }

  return (
    <aside
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-4 z-[90] w-[calc(100vw-2rem)] max-w-sm rounded-2xl border border-emerald-200 bg-white p-4 text-slate-900 shadow-2xl sm:right-6"
    >
      <button
        type="button"
        aria-label="Fechar aviso da aula"
        onClick={() => setDismissedOccurrenceId(liveClass.occurrenceId)}
        className="absolute right-3 top-3 rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
      >
        <X aria-hidden="true" className="h-4 w-4" />
      </button>

      <div className="flex gap-3 pr-6">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
          <BellRing aria-hidden="true" className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <p className="text-xs font-black uppercase tracking-wide text-emerald-700">
            {isLive ? 'Aula online acontecendo agora' : `Aula online em ${minutesUntilStart} min`}
          </p>
          <h2 className="mt-1 font-bold leading-snug">{liveClass.title}</h2>
          <p className="mt-1 text-sm text-slate-600">Com {liveClass.teacher}</p>
        </div>
      </div>

      <button
        type="button"
        onClick={enterRoom}
        className="mt-4 w-full rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
      >
        Entrar na sala ao vivo
      </button>
    </aside>
  );
}
