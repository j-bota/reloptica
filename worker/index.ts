import { bookingText, parseBooking } from './booking';

interface Env {
  ASSETS: Fetcher;
  BOOKING_TO: string;
  BOOKING_FROM: string;
  /** Missing until email is set up on the domain; the page then offers phone and WhatsApp instead. */
  BOOKING_EMAIL?: SendEmail;
  BOOKING_LIMIT?: RateLimit;
}

const headers = { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', 'X-Robots-Tag': 'noindex' };
const json = (body: unknown, status: number) => Response.json(body, { status, headers });

const maxBytes = 20_000;
/** Reads the body, or returns null once it passes the limit. Content-Length can be missing, so count the bytes. */
async function readBody(req: Request) {
  const chunks: Uint8Array<ArrayBuffer>[] = [];
  let size = 0;
  const reader = req.body?.getReader();
  if (reader) for (let r = await reader.read(); !r.done; r = await reader.read()) {
    size += r.value.byteLength;
    if (size > maxBytes) { await reader.cancel(); return null; }
    chunks.push(r.value);
  }
  return new Blob(chunks);
}

/** A limiter fault must not cost the shop a booking, so it lets the request through. */
async function tooMany(req: Request, env: Env) {
  try {
    const ip = req.headers.get('CF-Connecting-IP');
    return !!ip && !!env.BOOKING_LIMIT && !(await env.BOOKING_LIMIT.limit({ key: ip })).success;
  } catch { console.error('booking limiter failed'); return false; }
}

async function book(req: Request, env: Env): Promise<Response> {
  const url = new URL(req.url);
  if (req.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: { ...headers, Allow: 'POST' } });
  if (req.headers.get('Origin') !== url.origin) return json({ error: 'origin' }, 403);
  if (Number(req.headers.get('Content-Length') ?? 0) > maxBytes) return json({ error: 'size' }, 413);

  const wantsPage = !req.headers.get('Accept')?.includes('application/json');
  const done = (form: FormData) => wantsPage
    ? Response.redirect(new URL(form.get('lang') === 'en' ? '/en/request-received/' : '/pedido-recebido/', url).href, 303)
    : json({ ok: true }, 200);
  const fail = (error: string, status: number, fields?: string[]) => wantsPage
    ? new Response('Não foi possível enviar o pedido / Your request could not be sent. Tel. +351 289 462 437', { status, headers })
    : json({ error, fields }, status);

  if (await tooMany(req, env)) return fail('limit', 429);
  let form: FormData;
  try {
    const body = await readBody(req);
    if (!body) return json({ error: 'size' }, 413);
    form = await new Response(body, { headers: { 'Content-Type': req.headers.get('Content-Type') ?? '' } }).formData();
  } catch { return json({ error: 'format' }, 400); }

  if (form.get('website')) return done(form); // Hidden field: only bots fill it in.
  const result = parseBooking(form);
  if ('errors' in result) return fail('fields', 422, result.errors);
  if (!env.BOOKING_EMAIL) return fail('unavailable', 503);

  const b = result.booking;
  try {
    await env.BOOKING_EMAIL.send({
      from: { email: env.BOOKING_FROM, name: 'Site Relóptica' }, to: env.BOOKING_TO, replyTo: b.email,
      subject: `Pedido de marcação: ${b.first} ${b.last}`, text: bookingText(b),
    });
  } catch (e) {
    console.error('booking email failed', (e as { code?: string }).code ?? 'unknown'); // Never log customer data.
    return fail('send', 502);
  }
  return done(form);
}

export default {
  async fetch(req, env) {
    return new URL(req.url).pathname.replace(/\/$/, '') === '/api/booking' ? book(req, env) : env.ASSETS.fetch(req);
  },
} satisfies ExportedHandler<Env>;
