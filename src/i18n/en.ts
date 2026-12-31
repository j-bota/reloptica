import { site } from '../data/site';
import type { Copy } from './pt';
const free = site.freeExam;

export const en: Copy = {
  lang: 'en', home: '/en/', other: { label: 'PT', name: 'Português', lang: 'pt-PT' },
  title: 'Relóptica | Optician in Loulé, Algarve, since 1962',
  description: 'Family-run optician in Loulé since 1962. Eye exams, prescription glasses, sunglasses, contact lenses and brands such as Ray-Ban, Prada, Gucci and Tom Ford.',
  skip: 'Skip to content', menu: 'Menu', mainNav: 'Main navigation',
  nav: { collections: 'Eyewear', brands: 'Brands', services: 'Services', history: 'Our story', contact: 'Contact' },
  book: free ? 'Book a free eye exam' : 'Book an eye exam', call: 'Call', quick: 'Quick contact',
  hero: { kicker: 'Optician in Loulé, Algarve', a: 'Elevate', b: 'your vision', sub: "Iconic eyewear from the world's finest brands, and family eye care since 1962.", collections: 'See the collections' },
  hoursShort: 'Mon to Fri 9:00–18:30 · Sat 9:00–13:00',
  brands: { title: 'Brands we carry', eyewear: 'Frames and sunglasses', lenses: 'Prescription and contact lenses' },
  history: {
    kicker: 'Our story', a: 'Three generations of', b: 'vision and trust', lead: 'Family values. Lifetime bonds.',
    body: ["What started as a neighbourhood optician is now one of the Algarve's most trusted names in eye care. It is still family-run, now in its third generation, with the same values of trust, accountability and personal service.",
      'Our team combines current technology with an honest, unhurried approach to Optometry, Orthoptics and Contactology.'],
    stats: [['1962', 'Year founded'], ['3rd', 'Family generation'], ['26', 'Brands in store']],
    alt: ["A 1962 diary and the optician's original business card", 'The Relóptica team in the shop, celebrating 60 years'], caption: 'Founded in Loulé on 12 May 1962',
  },
  collections: {
    kicker: 'Shop by style', title: 'Find your perfect pair', open: 'See brands', close: 'Close',
    men: { name: 'For him', text: 'Classic or contemporary, frames with character that move with you every day.', alt: 'Man wearing aviator sunglasses' },
    women: { name: 'For her', text: 'Elegance that speaks for itself. Timeless sophistication with a modern character.', alt: 'Woman wearing black sunglasses and a red leather jacket' },
    kids: { name: 'For kids', text: 'Light, durable and fun, built for adventure without compromising on eye care.', alt: 'Round blue glasses with a light frame' },
  },
  services: {
    kicker: 'What we do', title: 'Expert services, personal touch',
    items: [['Eye examination', 'A full assessment of your vision by certified optometrists, with time to answer your questions.'],
      ['Frame fitting', 'Help finding frames that suit your face, your daily life and your personality.'],
      ['Contact lenses', 'Daily, monthly and specialist lenses, fitted with precision and with aftercare.'],
      ['Lens replacement', 'Zeiss and Essilor lenses for the frames you already own or for a new pair.']],
  },
  faq: { title: 'Common questions', items: [
    ['Where is Relóptica?', 'At Rua 5 de Outubro, 7, 8100-683 Loulé, in the Algarve, Portugal.'],
    ['What are the opening hours?', 'Monday to Friday from 9:00 to 18:30 and Saturday from 9:00 to 13:00. We are closed on Sunday.'],
    ['How do I book an eye exam?', `Fill in the request on this page, call +351 289 462 437 or message us on WhatsApp. We always confirm the time with you.${free ? ' The eye exam is free.' : ''}`],
    ['Which brands do you carry?', 'Ray-Ban, Prada, Gucci, Dior, Tom Ford, Persol, Silhouette and Porsche Design, among others. For lenses we work with Zeiss, Essilor, Bausch + Lomb and CooperVision.'],
    ['Can you replace only the lenses in my glasses?', 'Yes. We fit Zeiss and Essilor lenses in your existing frames.']] },
  insta: { kicker: 'Follow our story', view: 'View on Instagram', prev: 'Previous photos', next: 'Next photos', list: 'Instagram photos' },
  form: {
    kicker: 'Schedule a visit', title: free ? 'Book your free eye exam' : 'Book your eye exam',
    intro: 'Tell us when suits you. We will get in touch to confirm the time.',
    first: 'First name', last: 'Last name', email: 'Email', phone: 'Phone', date: 'Preferred day', time: 'Preferred time', message: 'Message', optional: '(optional)',
    times: [['', 'No preference'], ['morning', 'Morning (9:00–13:00)'], ['afternoon', 'Afternoon (13:00–18:30)']],
    note: 'Please leave out medical details. We use your data only to answer this request.', privacy: 'Privacy policy',
    submit: 'Request appointment', sending: 'Sending…',
    errors: { required: 'Please fill in this field.', email: 'Please enter a valid email.', date: 'Choose today or a later day.', sunday: 'We are closed on Sunday. Please choose another day.', saturday: 'On Saturday we are open in the morning only.' },
    okTitle: 'Request received', ok: 'Thank you. We will be in touch to confirm your appointment.',
    fail: 'Your request could not be sent. Please call us or send it on WhatsApp:', wa: 'Send on WhatsApp',
  },
  contact: { kicker: 'Visit us', title: 'Find Relóptica', address: 'Address', phone: 'Phone', email: 'Email', hours: 'Hours',
    hoursList: [['Monday to Friday', '9:00–18:30'], ['Saturday', '9:00–13:00'], ['Sunday', 'Closed']], phoneNote: 'Portuguese landline', follow: 'Follow us',
    directions: 'Get directions', map: 'Show map', mapNote: 'The map loads from Google, which may use cookies.', mapTitle: "Map showing Relóptica's location" },
  footer: { tag: 'Optician in Loulé since 1962', privacy: 'Privacy', privacyHref: '/en/privacy/', complaints: 'Complaints book' },
  received: '/en/request-received/', notFound: 'Page not found',
};
