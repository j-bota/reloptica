export type Booking = { lang: 'pt' | 'en'; first: string; last: string; email: string; phone: string; date: string; time: string; message: string };
const limits = { first: 80, last: 80, email: 200, phone: 40, date: 10, time: 10, message: 1500 } as const;

/** Today's date in the shop's time zone, as YYYY-MM-DD. */
export const today = (now = new Date()) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Lisbon' }).format(now);

/** Returns a clean booking, or the names of the fields that are wrong. */
export function parseBooking(f: FormData, now = new Date()): { booking: Booking } | { errors: string[] } {
  const errors: string[] = [];
  const v = {} as Record<keyof typeof limits, string>;
  for (const k of Object.keys(limits) as (keyof typeof limits)[]) {
    const raw = f.get(k);
    let s = typeof raw === 'string' ? raw.trim() : '';
    // Only the message may span lines: line breaks elsewhere could forge email headers.
    s = k === 'message' ? s.replace(/[^\P{Cc}\n\r\t]/gu, '') : s.replace(/\p{Cc}+/gu, ' ');
    if (s.length > limits[k]) errors.push(k);
    v[k] = s;
  }
  if (!v.first) errors.push('first');
  if (!v.last) errors.push('last');
  if (!/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]{2,}$/.test(v.email)) errors.push('email');
  if (!['', 'morning', 'afternoon'].includes(v.time)) errors.push('time');
  if (v.date) {
    const d = new Date(`${v.date}T12:00:00Z`);
    const real = /^\d{4}-\d{2}-\d{2}$/.test(v.date) && !isNaN(+d) && d.toISOString().startsWith(v.date);
    if (!real || v.date < today(now) || d.getUTCDay() === 0) errors.push('date');
    else if (d.getUTCDay() === 6 && v.time === 'afternoon') errors.push('time');
  }
  if (errors.length) return { errors: [...new Set(errors)] };
  return { booking: { ...v, lang: f.get('lang') === 'en' ? 'en' : 'pt' } };
}

export function bookingText(b: Booking) {
  const time = { morning: 'Manhã', afternoon: 'Tarde' }[b.time] ?? 'Sem preferência';
  return [`Nome: ${b.first} ${b.last}`, `E-mail: ${b.email}`, `Telefone: ${b.phone || '-'}`, `Dia preferido: ${b.date || 'Sem preferência'}`,
    `Período: ${time}`, `Idioma do cliente: ${b.lang === 'en' ? 'Inglês' : 'Português'}`, '', 'Mensagem:', b.message || '-'].join('\n');
}
