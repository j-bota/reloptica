import { site } from '../data/site';
import type { Copy } from './pt';
const free = site.freeExam;

export const en: Copy = {
  lang: 'en', home: '/en/', other: { label: 'PT', name: 'Português', lang: 'pt-PT' },
  title: 'Relóptica | Optician in Loulé, Algarve, since 1962',
  description: 'Family-run optician in Loulé since 1962. Eye exams, prescription glasses, sunglasses, contact lenses and brands such as Ray-Ban, Prada, Gucci and Tom Ford.',
  skip: 'Skip to content', menu: 'Menu', mainNav: 'Main navigation',
  nav: { collections: 'Eyewear', brands: 'Brands', services: 'Services', history: 'Our story', contact: 'Contact' },
  book: free ? 'Book a free eye exam' : 'Book an eye exam', bookShort: 'Book', call: 'Call', quick: 'Quick contact',
  hero: { a: 'See well.', b: 'Three generations of care.', c: 'Optician in Loulé, Algarve, since 1962', sub: 'Eye exams, prescription glasses, sunglasses and contact lenses, looked after by the same family.', collections: 'See the eyewear' },
  hoursShort: 'Mon to Fri 9:00–18:30 · Sat 9:00–13:00',
  brands: { title: 'Brands we carry', eyewear: 'Frames and sunglasses', lenses: 'Prescription and contact lenses' },
  history: {
    title: 'A family shop on Rua 5 de Outubro',
    body: ["What started as a neighbourhood optician is now one of the Algarve's most trusted names in eye care. It is still family-run, now in its third generation, with the same values of trust, accountability and personal service.",
      'Our team combines current technology with an honest, unhurried approach to Optometry, Orthoptics and Contactology.'],
    alt: ["A 1962 diary and the optician's original business card", 'The Relóptica team in the shop, celebrating 60 years'], caption: ['The diary from 1962, the year we opened, and the original business card.', 'The team in the shop, for Relóptica’s 60th anniversary.'],
  },
  collections: {
    title: 'Find your perfect pair', open: 'See brands', close: 'Close',
    men: { name: 'For him', text: 'Classic or contemporary, frames with character that move with you every day.', alt: 'Man wearing aviator sunglasses' },
    women: { name: 'For her', text: 'Elegance that speaks for itself. Timeless sophistication with a modern character.', alt: 'Woman wearing black sunglasses and a red leather jacket' },
    kids: { name: 'For kids', text: 'Light, durable and fun, built for adventure without compromising on eye care.', alt: 'Round blue glasses with a light frame' },
  },
  services: {
    title: 'Expert services, personal touch',
    items: [['Eye examination', 'A full assessment of your vision by certified optometrists, with time to answer your questions.'],
      ['Frame fitting', 'Help finding frames that suit your face, your daily life and your personality.'],
      ['Contact lenses', 'Daily, monthly and specialist lenses, fitted with precision and with aftercare.'],
      ['Lens replacement', 'Zeiss and Essilor lenses for the frames you already own or for a new pair.']],
  },
  faq: { title: 'Common questions', items: [
    ['Where is Relóptica?', 'At Rua 5 de Outubro, 7, 8100-683 Loulé, in the Algarve, Portugal.'],
    ['What are the opening hours?', 'Monday to Friday from 9:00 to 18:30 and Saturday from 9:00 to 13:00. We are closed on Sunday.'],
    ['How do I book an eye exam?', `Fill in the request on this page, call +351 289 462 437 or message us on WhatsApp. Appointments are in the morning, between 9:00 and 13:00, and we always confirm the time with you.${free ? ' The eye exam is free.' : ''}`],
    ['Which brands do you carry?', 'Ray-Ban, Prada, Gucci, Dior, Tom Ford, Persol, Silhouette and Porsche Design, among others. For lenses we work with Zeiss, Essilor, Bausch + Lomb and CooperVision.'],
    ['Can you replace only the lenses in my glasses?', 'Yes. We fit Zeiss and Essilor lenses in your existing frames.']] },
  insta: { view: 'View on Instagram', prev: 'Previous photos', next: 'Next photos', list: 'Instagram photos' },
  form: {
    title: free ? 'Book your free eye exam' : 'Book your eye exam',
    intro: 'Appointments are in the morning only, between 9:00 and 13:00. Tell us which day suits you and we will get in touch to confirm the time.',
    first: 'First name', last: 'Last name', email: 'Email', phone: 'Phone', date: 'Preferred day', message: 'Message', optional: '(optional)',
    note: 'Please leave out medical details. We use your data only to answer this request.', privacy: 'Privacy policy',
    direct: 'Rather sort it out now? Talk to us:', submit: 'Request appointment', sending: 'Sending…',
    errors: { required: 'Please fill in this field.', email: 'Please enter a valid email.', date: 'Choose today or a later day.', sunday: 'We are closed on Sunday. Please choose another day.' },
    okTitle: 'Request received', ok: 'Thank you. We will be in touch to confirm your appointment.',
    fail: 'Your request could not be sent. Please call us or send it on WhatsApp:', wa: 'Send on WhatsApp',
  },
  contact: { title: 'Find Relóptica', address: 'Address', phone: 'Phone', email: 'Email', hours: 'Hours',
    hoursList: [['Monday to Friday', '9:00–18:30'], ['Saturday', '9:00–13:00'], ['Sunday', 'Closed']], phoneNote: 'Portuguese landline', follow: 'Follow us',
    directions: 'Get directions', map: 'Show map', mapNote: 'The map loads from Google, which may use cookies.', mapTitle: "Map showing Relóptica's location" },
  footer: { tag: 'Optician in Loulé since 1962', privacy: 'Privacy', privacyHref: '/en/privacy/', complaints: 'Complaints book' },
  received: '/en/request-received/', notFound: 'Page not found',
};
