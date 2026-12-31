// Menu
const button = document.querySelector<HTMLButtonElement>('.menu-button')!;
const menu = document.getElementById('menu')!;
const setMenu = (open: boolean) => { button.setAttribute('aria-expanded', String(open)); menu.classList.toggle('open', open); };
button.addEventListener('click', () => setMenu(button.getAttribute('aria-expanded') !== 'true'));
menu.addEventListener('click', (e) => { if ((e.target as Element).closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); button.focus(); } });

// Collection windows
document.querySelectorAll<HTMLElement>('[data-dialog]').forEach((b) =>
  b.addEventListener('click', () => (document.getElementById(b.dataset.dialog!) as HTMLDialogElement).showModal()));
document.querySelectorAll('dialog').forEach((d) =>
  d.addEventListener('click', (e) => { if (e.target === d || (e.target as Element).closest('[data-close]')) d.close(); }));

// Hero lens: follows the pointer or finger. Without this script it rests over a frame.
const view = document.querySelector<HTMLElement>('.lens-view');
view?.addEventListener('pointermove', (e) => {
  const r = view.getBoundingClientRect();
  view.classList.add('held');
  view.style.setProperty('--x', `${((e.clientX - r.left) / r.width) * 100}%`);
  view.style.setProperty('--y', `${((e.clientY - r.top) / r.height) * 100}%`);
});

// Photo strip
const strip = document.querySelector<HTMLElement>('.strip');
document.querySelectorAll<HTMLElement>('[data-scroll]').forEach((b) =>
  b.addEventListener('click', () => strip?.scrollBy({ left: Number(b.dataset.scroll) * strip.clientWidth * 0.8 })));

// Map: nothing is requested from Google until the visitor asks for it
const map = document.querySelector<HTMLElement>('.map');
const mapButton = map?.querySelector('button');
if (map && mapButton) {
  mapButton.hidden = false;
  mapButton.addEventListener('click', () => {
    const f = document.createElement('iframe');
    f.title = map.dataset.title!; f.src = map.dataset.src!; f.referrerPolicy = 'no-referrer-when-downgrade';
    map.replaceChildren(f); f.focus();
  });
}

// Booking form
const form = document.querySelector<HTMLFormElement>('.booking form');
if (form) {
  const text = JSON.parse(form.dataset.errors!) as Record<string, string>;
  const field = (n: string) => form.elements.namedItem(n) as HTMLInputElement;
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Lisbon' }).format(new Date());
  field('date').min = today;
  form.noValidate = true; // The checks below replace the browser's, in the page's language.

  const problem = (n: string): string => {
    const i = field(n), v = i.value.trim();
    if (i.required && !v) return text.required;
    if (n === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return text.email;
    if (n === 'date' && v) return v < today ? text.date : new Date(`${v}T12:00:00Z`).getUTCDay() === 0 ? text.sunday : '';
    return '';
  };
  const show = (n: string, msg: string) => {
    document.getElementById(`e-${n}`)!.textContent = msg;
    if (msg) field(n).setAttribute('aria-invalid', 'true'); else field(n).removeAttribute('aria-invalid');
  };
  const names = ['first', 'last', 'email', 'date'];
  // Re-check only fields already marked wrong, while typing. Doing it on blur would move the button away mid-click.
  form.addEventListener('input', () => names.forEach((n) => { if (field(n).hasAttribute('aria-invalid')) show(n, problem(n)); }));

  const failed = form.querySelector<HTMLElement>('.failed')!;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    names.forEach((n) => show(n, problem(n)));
    const bad = names.find((n) => problem(n));
    if (bad) return field(bad).focus();
    const submit = form.querySelector<HTMLButtonElement>('[type=submit]')!, label = submit.textContent;
    submit.disabled = true; submit.textContent = form.dataset.sending!; failed.hidden = true;
    try {
      const r = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!r.ok) throw new Error(String(r.status));
      form.hidden = true;
      const done = document.querySelector<HTMLElement>('.received')!;
      done.hidden = false; done.focus();
    } catch {
      const wa = failed.querySelector<HTMLAnchorElement>('[data-wa]')!;
      const lines = ['first', 'last', 'phone', 'date', 'message'].map((n) => field(n).value.trim()).filter(Boolean);
      wa.href = `${wa.dataset.wa}?text=${encodeURIComponent(lines.join('\n'))}`;
      failed.hidden = false;
    } finally { submit.disabled = false; submit.textContent = label; }
  });
}
