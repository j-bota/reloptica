# Cloudflare setup, step by step

Everything needed to put reloptica.com on Cloudflare. It uses only the Free plan. **Parts 1 to 3 publish a test address and do not touch the domain.** Parts 4 to 7 move the domain, so start them only when the test site is approved.

Cloudflare renames menus now and then. If a name differs, use the search box at the top of the dashboard.

| Part | What it does | Who |
|---|---|---|
| 1 | Cloudflare account, token and account ID | You |
| 2 | The two secrets in GitHub | You |
| 3 | Publish to the test address | GitHub, automatically |
| 4 | Move the domain's DNS to Cloudflare | You |
| 5 | Connect reloptica.com and www | You, plus one code change |
| 6 | Security and speed options | You |
| 7 | Booking emails | You, plus one code change |

**Do not create the project by hand.** Skip "Create application", "Import a repository" and "Connect to Git" in Cloudflare. GitHub creates the project, named `reloptica`, the first time it publishes. A second one made by hand would conflict with it.

## Part 1: Account, token and account ID

1. Create a free account at <https://dash.cloudflare.com/sign-up> and confirm your email.
2. Turn on two-factor authentication: **My Profile > Authentication**.
3. Open **Workers & Pages**. If asked for a `workers.dev` subdomain, choose a short name. It becomes part of the test address: `reloptica.YOUR-NAME.workers.dev`.
4. If asked for a plan, choose **Free**.

### Create the token (`CLOUDFLARE_API_TOKEN`)

1. Open <https://dash.cloudflare.com/profile/api-tokens> and select **Create Token**.
2. Next to **Edit Cloudflare Workers**, select **Use template**.
3. Leave the permissions as they are.
4. **Account Resources:** Include, then your account.
5. **Zone Resources:** Include, **All zones from an account**, then your account.
6. Leave **Client IP Address Filtering** empty. GitHub's addresses change.
7. **TTL:** leave it empty, or set one year and add a calendar reminder to replace it.
8. Select **Continue to summary**, then **Create Token**.
9. Copy the token now. Cloudflare shows it only once. If you lose it, create another.

Use this token, **not** the "Global API Key". Never put it in a chat, an email or a file.

### Find the account ID (`CLOUDFLARE_ACCOUNT_ID`)

Open **Workers & Pages** and copy **Account ID**. You can also open the menu beside your account name on the account list and choose **Copy account ID**. It has 32 letters and numbers.

## Part 2: Save both in GitHub

1. Open <https://github.com/j-bota/reloptica/settings/secrets/actions>.
2. Stay on the **Secrets** tab, not **Variables**.
3. Under **Repository secrets**, select **New repository secret**.
4. Name: `CLOUDFLARE_API_TOKEN`. Secret: the token. Select **Add secret**.
5. Select **New repository secret** again. Name: `CLOUDFLARE_ACCOUNT_ID`. Secret: the account ID. Select **Add secret**.

**Check:** both names are now listed under **Repository secrets**, spelled exactly as above. GitHub never shows the values again; that is normal.

If the publish run says "Cloudflare secrets are not set", they are usually in the wrong place: the **Variables** tab, the **Codespaces** or **Dependabot** pages, another repository, or under a slightly different name.

## Part 3: Publish the test site

1. Open <https://github.com/j-bota/reloptica/actions/workflows/site.yml>.
2. Select **Run workflow**, choose `main`, then **Run workflow**.
3. When it finishes, open the run. The test address is in the summary.
4. In Cloudflare, **Workers & Pages** now lists `reloptica`.

| Error in the run | Fix |
|---|---|
| Authentication error, code 10000 | The token is wrong or lacks the account. Create a new one and update the secret |
| Asks for a `workers.dev` subdomain | Do step 3 of Part 1 |

Test the site on your phone and computer before going on. Search engines are told to ignore this address. Its booking form will ask people to call or use WhatsApp until Part 7.

## Part 4: Move the domain's DNS

The domain stays registered and paid for at Squarespace. Only its DNS moves.

### In Cloudflare

1. In Squarespace, open the domain's **DNS** page and take a screenshot of every record.
2. In Cloudflare, open **Domains** and select **Onboard a domain**.
3. Enter `reloptica.com`, without www. Let it scan for DNS records.
4. If asked about AI crawlers, choose **not to block them**, and do not let Cloudflare manage `robots.txt`. Blocking would keep Relóptica out of AI answers.
5. Choose the **Free** plan.
6. Compare the records with the screenshot, then:

| Record | Action |
|---|---|
| A, `reloptica.com`, `75.2.60.5` | **Delete.** Old Netlify site |
| CNAME, `www`, `reloptica.netlify.app` | **Delete.** Old Netlify site |
| Anything else | **Keep.** On 31 December 2026 a check from outside found no email or other common records |

7. Continue, and copy the two nameservers Cloudflare gives you.

### In Squarespace

1. Open **Domains**, then `reloptica.com`.
2. Open **DNS > DNSSEC** and make sure it is **off**. It was off on 31 December 2026. If you find it on, turn it off and wait 24 hours before the next step.
3. Open **DNS > Domain Nameservers** and select **Use Custom Nameservers**.
4. Enter the two Cloudflare nameservers exactly, remove any others, and save.

**Check:** Cloudflare emails you when the domain is **Active**. This is often quick but can take 24 hours or more.

**To undo:** switch back to the Squarespace nameservers.

## Part 5: Connect reloptica.com and www

Wait until the domain is **Active**.

### The main address

This is a code change, so the setting is kept with the site. In `wrangler.jsonc`, add this after `vars`, with a comma after the `vars` line:

```jsonc
"routes": [{ "pattern": "reloptica.com", "custom_domain": true }]
```

When it reaches `main`, Cloudflare creates the DNS record and the HTTPS certificate. Do not add an A record for `reloptica.com` yourself.

### The www address

1. In the domain, open **DNS > Records** and select **Add record**:

| Field | Value |
|---|---|
| Type | `AAAA` |
| Name | `www` |
| IPv6 address | `100::` |
| Proxy status | **Proxied** (orange cloud) |

2. Open **Rules > Overview**, select **Create rule > Redirect Rule**, and choose the template **Redirect from WWW to root**.
3. Check that the status code is **301** and **Preserve query string** is on. Select **Deploy**.

## Part 6: Options

Open the domain in Cloudflare.

**Turn on**

| Where | Option |
|---|---|
| **SSL/TLS > Edge Certificates** | **Always Use HTTPS** |
| **SSL/TLS > Edge Certificates** | **Minimum TLS Version:** 1.2 |
| **Caching > Configuration** | **Crawler Hints**, which tells Bing and others about changes |
| **DNS > Settings** | **DNSSEC**, once everything has worked for a few days. Cloudflare shows a DS record; add it in Squarespace under **DNS > DNSSEC** |

**Leave off**

| Option | Why |
|---|---|
| Rocket Loader | The site is already fast, and this can break its scripts |
| Email Address Obfuscation | Changes the email links on the page |
| Bot Fight Mode | Can challenge real visitors and useful crawlers. The form has its own spam trap |
| Block AI bots, managed `robots.txt` | Keeps Relóptica out of AI answers |
| Web Analytics automatic setup | The site's security policy blocks its script. The privacy page says there is no tracking |
| HSTS in the dashboard | The site already sends it |
| Any paid add-on | Not needed |

**Check:** all four of these must end at `https://reloptica.com/`: `http://reloptica.com`, `https://reloptica.com`, `http://www.reloptica.com` and `https://www.reloptica.com`.

## Part 7: Booking emails

Sending to an address you have verified is free.

1. In Cloudflare, search for **Email Routing**, open it for `reloptica.com` and enable it. Accept the MX and TXT records it adds.
2. Under **Destination addresses**, add `relopticajld@gmail.com`.
3. Open that Gmail inbox and select the link in Cloudflare's message. The address must show as **Verified**.
4. In `wrangler.jsonc`, add this beside `routes`, separated by a comma, and publish:

```jsonc
"send_email": [{ "name": "BOOKING_EMAIL", "destination_address": "relopticajld@gmail.com" }]
```

5. Send a test booking on the live site. Check that it arrives, is not in spam, and that **Reply** goes to the customer.
6. Add a DNS record that stops others faking your address, then send another test booking:

| Type | Name | Content |
|---|---|---|
| `TXT` | `_dmarc` | `v=DMARC1; p=quarantine; adkim=s; aspf=r` |

Cloudflare may list these messages as "dropped" in the Email Routing summary even when they were delivered. Trust the inbox.

## If something goes wrong

- **A bad update:** open **Workers & Pages > reloptica > Deployments** and roll back to an earlier version.
- **Limits:** page views are free and unlimited. The Free plan allows 100,000 booking-function requests a day, far more than needed.
- **A leaked token:** delete it on the API Tokens page, create another, and update the GitHub secret.

## Sources

Cloudflare: [API tokens](https://developers.cloudflare.com/fundamentals/api/get-started/create-token/), [adding a domain](https://developers.cloudflare.com/fundamentals/manage-domains/add-site/), [custom domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/), [www redirect](https://developers.cloudflare.com/rules/url-forwarding/examples/redirect-www-to-root/), [email from Workers](https://developers.cloudflare.com/email-service/configuration/send-bindings/), [email pricing](https://developers.cloudflare.com/email-service/platform/pricing/). Squarespace: [nameservers](https://support.squarespace.com/hc/en-us/articles/4404183898125-Review-change-or-reset-your-domain-s-nameservers), [DNSSEC](https://support.squarespace.com/hc/en-us/articles/31094668921229-DNSSEC-for-Squarespace-domains).
