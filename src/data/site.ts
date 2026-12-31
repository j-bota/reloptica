/** Single source of truth for business facts. Change them here and every page, link and structured-data block follows. */
export const site = {
  url: 'https://reloptica.com',
  name: 'Relóptica',
  /** Who legally answers for the business, shown on the privacy pages. */
  legal: { name: 'Jose Laginha Duarte, Cabeça de Casal da Herança', nif: '744816769' },
  founded: '1962-05-12',
  phone: { display: '+351 289 462 437', href: 'tel:+351289462437', e164: '+351289462437' },
  whatsapp: 'https://wa.me/351965772578',
  email: 'relopticajld@gmail.com',
  address: { street: 'Rua 5 de Outubro, 7', postalCode: '8100-683', city: 'Loulé', region: 'Faro', country: 'PT' },
  hours: { weekday: { opens: '09:00', closes: '18:30' }, saturday: { opens: '09:00', closes: '13:00' } },
  instagram: 'https://www.instagram.com/reloptica_loule/',
  facebook: 'https://www.facebook.com/reloptica.opticamedica/',
  directions: 'https://www.google.com/maps/dir/?api=1&destination=Rel%C3%B3ptica%2C%20Rua%205%20de%20Outubro%207%2C%208100-683%20Loul%C3%A9',
  mapEmbed: 'https://www.google.com/maps?q=Rua+5+de+Outubro+7,+8100-683+Loul%C3%A9&z=16&output=embed',
  complaints: 'https://www.livroreclamacoes.pt/',
  /** Set to false to remove every "free" from the eye-exam wording. */
  freeExam: true,
} as const;
