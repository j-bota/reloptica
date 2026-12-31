# Operations

## How publishing works
Every push is type-checked, built and tested in Chromium, Firefox and WebKit (Safari's engine). A branch then gets a preview address, shown in the workflow summary. Merging to `main` publishes the site.

## One-time setup
1. In Cloudflare, create an API token from the **Edit Cloudflare Workers** template, limited to this account.
2. In GitHub, open **Settings > Secrets and variables > Actions** and add `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.
3. In **Settings > Environments > production**, add yourself as a required reviewer, so nothing goes live without approval.
4. In **Settings > Branches**, protect `main` and require the `test` job.
5. The first publication must come from `main`; previews work after that. It appears on a `workers.dev` address only, which search engines are told to ignore.

## Domain move
Do these in order. The domain stays registered at Squarespace.

1. Save a screenshot of every record on the Squarespace DNS page.
2. In Cloudflare, add `reloptica.com` on the Free plan. Compare the imported records with the screenshot. **Delete the old Netlify records**: A `75.2.60.5` and CNAME `www`.
3. In Squarespace, make sure DNSSEC is off, then replace the nameservers with the two Cloudflare gives you.
4. When Cloudflare shows the domain as active, uncomment `routes` in `wrangler.jsonc` and merge. Cloudflare creates the record and the certificate.
5. Add a proxied `www` record (AAAA `100::`) and a Redirect Rule from `www.reloptica.com/*` to `https://reloptica.com/$1`, permanent (301).
6. In **SSL/TLS > Edge Certificates**, turn on **Always Use HTTPS**. Later, turn on DNSSEC and add the DS record in Squarespace.
7. Check that `https://reloptica.com`, `https://www.reloptica.com` and the `http://` versions all end at `https://reloptica.com/`.

To undo: put the previous nameservers back in Squarespace. Note that they point to a Netlify site that no longer works.

## Booking email
Until this is done, the form tells visitors to call or use WhatsApp. It never claims that a request was sent.

1. In Cloudflare, turn on **Email Routing** for the domain. It adds its own MX and SPF records. The domain had no email records before.
2. Add `relopticajld@gmail.com` as a destination address and click the link in the confirmation email.
3. Uncomment `send_email` in `wrangler.jsonc` and merge.
4. Send a test booking. Confirm that it arrives, is not in spam, and that **Reply** goes to the customer.
5. Add a DMARC record: TXT `_dmarc` with `v=DMARC1; p=quarantine; adkim=s; aspf=r`.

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
