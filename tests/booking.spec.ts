import { expect, test } from '@playwright/test';
import { parseBooking, today } from '../worker/booking';
import worker from '../worker/index';

const now = new Date('2027-01-04T10:00:00Z'); // a Monday
const good = { first: 'Ana', last: 'Silva', email: 'ana@example.com', phone: '', date: '2027-01-09', time: 'morning', message: 'Olá', lang: 'pt' };
const form = (o: Record<string, string>) => { const f = new FormData(); for (const [k, v] of Object.entries({ ...good, ...o })) f.set(k, v); return f; };
const errors = (o: Record<string, string>) => { const r = parseBooking(form(o), now); return 'errors' in r ? r.errors : []; };

test('accepts a valid request and rejects bad ones', () => {
  expect(errors({})).toEqual([]);
  expect(errors({ first: ' ', email: 'x' })).toEqual(['first', 'email']);
  expect(errors({ date: '2027-01-10' })).toEqual(['date']); // Sunday
  expect(errors({ date: '2027-01-02' })).toEqual(['date']); // past
  expect(errors({ date: '2027-02-31' })).toEqual(['date']); // not a real day
  expect(errors({ time: 'afternoon' })).toEqual(['time']); // Saturday afternoon
  expect(errors({ message: 'a'.repeat(1501) })).toEqual(['message']);
});
test('line breaks cannot reach the email headers', () => {
  const r = parseBooking(form({ first: 'Ana\r\nBcc: x@example.com' }), now);
  expect('booking' in r && r.booking.first).toBe('Ana Bcc: x@example.com');
});
test('uses the date in Lisbon', () => expect(today(new Date('2026-07-01T23:30:00Z'))).toBe('2026-07-02'));

const call = async (o: Record<string, string>, email?: { send: (m: any) => Promise<any> }, headers: Record<string, string> = {}) => {
  const req = new Request('https://reloptica.com/api/booking', { method: 'POST', body: form({ date: '', ...o }), headers: { Origin: 'https://reloptica.com', Accept: 'application/json', ...headers } });
  return (worker.fetch as any)(req, { BOOKING_TO: 'shop@example.com', BOOKING_FROM: 'site@example.com', BOOKING_EMAIL: email }, {}) as Promise<Response>;
};
test('sends one email to the shop, with replies going to the customer', async () => {
  const sent: any[] = [];
  const r = await call({}, { send: async (m) => sent.push(m) });
  expect(r.status).toBe(200);
  expect(sent).toHaveLength(1);
  expect(sent[0]).toMatchObject({ to: 'shop@example.com', replyTo: 'ana@example.com', subject: 'Pedido de marcação: Ana Silva' });
});
test('never reports success when nothing was sent', async () => {
  expect((await call({})).status).toBe(503);
  expect((await call({}, { send: async () => { throw new Error('x'); } })).status).toBe(502);
  expect((await call({ email: '' }, { send: async () => {} })).status).toBe(422);
});
test('blocks other origins and drops bots', async () => {
  const sent: any[] = []; const email = { send: async (m: any) => sent.push(m) };
  expect((await call({}, email, { Origin: 'https://evil.example' })).status).toBe(403);
  expect((await call({ website: 'spam' }, email)).status).toBe(200);
  expect(sent).toHaveLength(0);
});
test('works without JavaScript', async () => {
  const r = await call({ lang: 'en' }, { send: async () => {} }, { Accept: 'text/html' });
  expect(r.status).toBe(303);
  expect(r.headers.get('Location')).toBe('https://reloptica.com/en/request-received/');
});
test('limits repeated requests, but a limiter fault never blocks a booking', async () => {
  const post = async (limit: (o: { key: string }) => Promise<{ success: boolean }>) => {
    const sent: any[] = [];
    const req = new Request('https://reloptica.com/api/booking', { method: 'POST', body: form({ date: '' }), headers: { Origin: 'https://reloptica.com', Accept: 'application/json', 'CF-Connecting-IP': '192.0.2.1' } });
    const r: Response = await (worker.fetch as any)(req, { BOOKING_TO: 'shop@example.com', BOOKING_FROM: 'site@example.com', BOOKING_EMAIL: { send: async (m: any) => sent.push(m) }, BOOKING_LIMIT: { limit } }, {});
    return [r.status, sent.length];
  };
  const keys: string[] = [];
  expect(await post(async ({ key }) => { keys.push(key); return { success: false }; })).toEqual([429, 0]);
  expect(keys).toEqual(['192.0.2.1']);
  expect(await post(async () => ({ success: true }))).toEqual([200, 1]);
  expect(await post(async () => { throw new Error('x'); })).toEqual([200, 1]);
});
test('refuses an oversized body that does not state its length', async () => {
  const body = new Blob(['a'.repeat(50_000)]).stream();
  const req = new Request('https://reloptica.com/api/booking', { method: 'POST', body, duplex: 'half', headers: { Origin: 'https://reloptica.com', 'Content-Type': 'application/x-www-form-urlencoded' } } as RequestInit);
  expect(req.headers.get('Content-Length')).toBeNull();
  expect(((await (worker.fetch as any)(req, {}, {})) as Response).status).toBe(413);
});
