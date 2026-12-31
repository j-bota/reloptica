# reloptica.com

Website of Relóptica, an optician in Loulé, Portugal. Portuguese at `/`, English at `/en/`.

Built with [Astro](https://astro.build) as plain HTML pages and hosted on Cloudflare Workers. A small function in `worker/` emails booking requests to the shop.

| To change | Edit |
|---|---|
| Hours, phone, address, links, "free" exam wording, legal name and NIF | `src/data/site.ts` (hours are also written out in both `src/i18n` files) |
| Text | `src/i18n/pt.ts` and `src/i18n/en.ts` |
| Brands | `src/data/brands.ts`, logos in `src/assets/brands` |
| Photos | `src/assets` |
| Privacy policy | `src/pages/privacidade.astro` and `src/pages/en/privacy.astro` |

```bash
npm ci
npm run dev      # edit with live reload
npm run start    # run as on Cloudflare, at http://localhost:8787
npm run check && npm run build && npm test
```

Cloudflare setup: [docs/CLOUDFLARE.md](docs/CLOUDFLARE.md). Rollback and maintenance: [docs/OPERATIONS.md](docs/OPERATIONS.md). The original site is kept in the first commit.
