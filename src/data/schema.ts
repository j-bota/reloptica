import type { Copy } from '../i18n/pt';
import { brands } from './brands';
import { site } from './site';

const days = (dayOfWeek: string[], h: { opens: string; closes: string }) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek, ...h });

export const homeGraph = (t: Copy) => {
  const url = new URL(t.home, site.url).href;
  const shop = `${site.url}/#optician`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Optician', '@id': shop, name: site.name, url: `${site.url}/`, description: t.description, foundingDate: site.founded,
        telephone: site.phone.e164, email: site.email, image: `${site.url}/og.jpg`, logo: `${site.url}/logo.png`, hasMap: site.directions,
        address: { '@type': 'PostalAddress', streetAddress: site.address.street, postalCode: site.address.postalCode, addressLocality: site.address.city, addressRegion: site.address.region, addressCountry: site.address.country },
        openingHoursSpecification: [days(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], site.hours.weekday), days(['Saturday'], site.hours.saturday)],
        areaServed: ['Loulé', 'Algarve'], knowsLanguage: ['pt-PT', 'en'], sameAs: [site.instagram, site.facebook],
        brand: brands.map((b) => ({ '@type': 'Brand', name: b.name })),
        hasOfferCatalog: { '@type': 'OfferCatalog', name: t.services.title, itemListElement: t.services.items.map(([name, description]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name, description } })) },
      },
      { '@type': 'WebSite', '@id': `${site.url}/#website`, url: `${site.url}/`, name: site.name, inLanguage: ['pt-PT', 'en'], publisher: { '@id': shop } },
      { '@type': 'WebPage', '@id': `${url}#page`, url, name: t.title, description: t.description, inLanguage: t.lang, isPartOf: { '@id': `${site.url}/#website` }, about: { '@id': shop } },
      { '@type': 'FAQPage', '@id': `${url}#faq`, inLanguage: t.lang, isPartOf: { '@id': `${url}#page` }, mainEntity: t.faq.items.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })) },
    ],
  };
};
