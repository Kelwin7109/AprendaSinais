export const LIVE_CLASSES = [
  {
    id: 'expressoes-faciais',
    title: 'Expressões faciais e parâmetros',
    teacher: 'Roberto Andrade',
    weekday: 3,
    hour: 15,
    minute: 0,
    durationMinutes: 60,
  },
  {
    id: 'classificadores-tridimensionais',
    title: 'Classificadores tridimensionais',
    teacher: 'Roberto Andrade',
    weekday: 5,
    hour: 19,
    minute: 30,
    durationMinutes: 60,
  },
];

function nextOccurrence(liveClass, now) {
  const startsAt = new Date(now);
  const daysUntilClass = (liveClass.weekday - startsAt.getDay() + 7) % 7;
  startsAt.setDate(startsAt.getDate() + daysUntilClass);
  startsAt.setHours(liveClass.hour, liveClass.minute, 0, 0);

  let endsAt = new Date(startsAt.getTime() + liveClass.durationMinutes * 60_000);
  if (now >= endsAt) {
    startsAt.setDate(startsAt.getDate() + 7);
    endsAt = new Date(startsAt.getTime() + liveClass.durationMinutes * 60_000);
  }

  return { ...liveClass, startsAt, endsAt, occurrenceId: `${liveClass.id}:${startsAt.toISOString()}` };
}

export function getLiveClassReminder(now = new Date(), scheduledClasses = LIVE_CLASSES) {
  const reminderLeadTime = 15 * 60_000;

  return scheduledClasses
    .map((liveClass) => {
      if (liveClass.inicioEm || liveClass.startsAt) {
        const startsAt = new Date(liveClass.inicioEm || liveClass.startsAt);
        const durationMinutes = Number(liveClass.duracaoMinutos ?? liveClass.durationMinutes ?? 60);
        return {
          ...liveClass,
          title: liveClass.titulo || liveClass.title,
          teacher: liveClass.professor || liveClass.teacher || 'Professor(a)',
          startsAt,
          endsAt: new Date(startsAt.getTime() + durationMinutes * 60_000),
          occurrenceId: String(liveClass.id || `${liveClass.title}:${startsAt.toISOString()}`),
        };
      }
      return nextOccurrence(liveClass, now);
    })
    .filter((liveClass) => liveClass.ativa !== false && liveClass.active !== false)
    .filter((liveClass) => liveClass.inscrito !== false)
    .filter(({ startsAt, endsAt }) => now >= startsAt.getTime() - reminderLeadTime && now < endsAt)
    .sort((first, second) => first.startsAt - second.startsAt)[0] ?? null;
}
