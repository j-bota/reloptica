# Operations

## How publishing works
Every push is type-checked, built and tested in Chromium, Firefox and WebKit (Safari's engine). A branch then gets a preview address, shown in the workflow summary. Merging to `main` publishes the site.

## Setup
Cloudflare, the domain move and booking email are covered step by step in [CLOUDFLARE.md](CLOUDFLARE.md).

In GitHub, also:
1. In **Settings > Environments > production**, add yourself as a required reviewer, so nothing goes live without approval.
2. In **Settings > Branches**, protect `main` and require the `test` job.

## Rollback
- **Fast:** `npx wrangler rollback`, or in Cloudflare open the Worker, then **Deployments**, and choose an earlier version.
- **Lasting:** `git revert <commit>` and merge. Otherwise the next publication brings the problem back.

## Search launch
1. Verify the domain in [Google Search Console](https://search.google.com/search-console) with a DNS record and submit `https://reloptica.com/sitemap-index.xml`.
2. Import the site into [Bing Webmaster Tools](https://www.bing.com/webmasters). Turn on **Crawler Hints** in Cloudflare, which uses IndexNow.
3. Set the same name, address, phone and hours in Google Business Profile, Facebook and Instagram.
4. When you control `reloptica.pt`, redirect it permanently (301):

| From reloptica.pt | To reloptica.com |
|---|---|
| `/`, `/contactos/` and any other Portuguese page | `/` |
| `/en/home-en/`, `/en/about-reloptica/`, `/en/brands/` and any other `/en/` page | `/en/` |

Until then, ask its owner to correct the opening hours there. Conflicting hours confuse customers, Google and AI assistants.

## Maintenance
- **Monthly:** review the Dependabot update, and send a test booking.
- **Quarterly:** check hours, brands and Search Console.
- **Yearly:** renew the domain and replace the Cloudflare API token.
