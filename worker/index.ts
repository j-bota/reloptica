import { bookingText, parseBooking } from './booking';

interface Env {
  ASSETS: Fetcher;
  BOOKING_TO: string;
  BOOKING_FROM: string;
  /** Missing until email is set up on the domain; the page then offers phone and WhatsApp instead. */
  BOOKING_EMAIL?: SendEmail;
}

const headers = { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', 'X-Robots-Tag': 'noindex' };
const json = (body: unknown, status: number) => Response.json(body, { status, headers });

async function book(req: Request, env: Env): Promise<Response> {
  const url = new URL(req.url);
  if (req.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: { ...headers, Allow: 'POST' } });
  if (req.headers.get('Origin') !== url.origin) return json({ error: 'origin' }, 403);
  if (Number(req.headers.get('Content-Length') ?? 0) > 20_000) return json({ error: 'size' }, 413);

  let form: FormData;
  try { form = await req.formData(); } catch { return json({ error: 'format' }, 400); }
  const wantsPage = !req.headers.get('Accept')?.includes('application/json');
  const done = () => wantsPage
    ? Response.redirect(new URL(form.get('lang') === 'en' ? '/en/request-received/' : '/pedido-recebido/', url).href, 303)
    : json({ ok: true }, 200);
  const fail = (error: string, status: number, fields?: string[]) => wantsPage
    ? new Response('Não foi possível enviar o pedido / Your request could not be sent. Tel. +351 289 462 437', { status, headers })
    : json({ error, fields }, status);

  if (form.get('website')) return done(); // Hidden field: only bots fill it in.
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
  return done();
}

export default {
  async fetch(req, env) {
    return new URL(req.url).pathname.replace(/\/$/, '') === '/api/booking' ? book(req, env) : env.ASSETS.fetch(req);
  },
} satisfies ExportedHandler<Env>;
