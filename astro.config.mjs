import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://reloptica.com',
  trailingSlash: 'always',
  // No inline CSS or JS, so the Content-Security-Policy can stay strict.
  build: { inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } },
  integrations: [sitemap({
    filter: (p) => !/pedido-recebido|request-received/.test(p),
    serialize: (i) => {
      const pairs = [['/', '/en/'], ['/privacidade/', '/en/privacy/']];
      const pair = pairs.find((x) => x.includes(new URL(i.url).pathname));
      if (pair) i.links = [{ lang: 'pt-PT', url: `https://reloptica.com${pair[0]}` }, { lang: 'en', url: `https://reloptica.com${pair[1]}` }];
      return i;
    },
  })],
});
