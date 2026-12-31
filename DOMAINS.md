# Domain registration

Use Node 22 or newer. Run `npm run dev` for the website and local APIs at <http://127.0.0.1:8787/>. Run `npm run build` to create `dist/` and `npm run preview` to check that build locally. For Cloudflare Pages, use `npm run build` and output directory `dist`. Run Wrangler from the repository root so it includes `functions/`. The business card in `output/pdf/` stays outside the public site.

Open <http://127.0.0.1:8787/domains.html> to test domain search. Static hosting also works for preliminary DNS checks and registration requests. For a static deployment, publish only the contents of `dist/`. The request form opens a draft in WhatsApp or an email addressed to `mail@adamj.link`. It stores no orders and takes no payment.

## Spyder Web design briefs

Cloudflare Pages serves Spyder Web through `functions/spyder-web.js` and handles `POST /api/brief` in `functions/api/brief.js`. Deploy from the project root with Wrangler and a public-assets-only directory. Keep `brief.mjs` and `functions` outside that directory. This works independently of the domain search server.

Verify a sending domain in [Resend](https://resend.com/domains) and create a [sending-only key](https://resend.com/api-keys) restricted to it. Set `RESEND_API_KEY` as an encrypted secret and `SPYDER_FROM` as a bare sender address on that domain in the production Pages project. Redeploy after setting them. For a standalone Node deployment, set the same values in the server environment and restart Node. Keep secrets out of public files and logs. Allow 20 MB JSON requests over HTTPS and rate-limit the endpoint at the edge. The in-process throttle is local to each instance. Send a sample brief with images and confirm receipt at `mail@adamj.link`.

The server sends the brief and images to that fixed inbox through Resend. The customer's email is the reply address. The site keeps no server-side file archive. Originals can contain metadata. The browser substitutes preview copies for SVG logos, images restored after reloading and large files as needed to keep attachments under 14 MB. The review screen identifies these copies.

Without the settings or on static hosting, customers can download a pre-addressed `.eml` draft with images for compatible email apps. Text-only fallback requests and standalone UX and email enquiries use the existing email app flow.

## Take a first order manually

Use the [reseller panel](https://dm.apiname.com/) for customer domains. Sign in or select **Become a Reseller** and verify an email address you can already receive mail at. Enable two-factor authentication. This route needs no API keys or changes to the AJ Digital Services domain, DNS or hosting.

1. Look up the exact customer domain in the panel. Check registration and renewal costs against the GBP rates in `site.js`, including currency conversion and payment fees. Confirm the balance can cover registration before accepting payment.
2. Confirm the spelling, one-year term, total, renewal arrangements and what happens if the name becomes unavailable. Obtain the customer's approval and the required registrant details securely. Check how to set up DNS for this customer.
3. Recheck availability. In the correct business account, [create a one-off Stripe invoice](https://docs.stripe.com/invoicing/dashboard) with the exact domain and term. Preview the business name and payment page before sending. Payment does not reserve the name.
4. Verify the payment succeeded in Stripe. Recheck the price and availability, then register once in the panel using the customer's registrant details. If the result is unclear, check the order history before retrying. If the name is definitively unavailable, refund the unfulfilled purchase.
5. Verify activation, contact verification and renewal settings. Send confirmation and the expiry date to the customer. Set a reminder well before renewal.

## Optional API setup for registrar searches and operator registration

1. Use a server with a fixed outbound IP. Add that IP under Developer → API & Access in the [reseller panel](https://dm.apiname.com/).
2. Set `DNA_RESELLER_ID`, `DNA_API_KEY` and `DNA_ENV` in the server environment. Keep credentials out of the website folder and browser. Use `test` with sandbox credentials for an operator test. Only `live` with production credentials enables registrar searches on the public page.
3. Restart the server. Serve the site and `/api/domains` together behind HTTPS or use the Pages setup below. Limit requests at the hosting provider to protect the reseller quota. Both the domain search and Spyder Web use the annual prices in `site.js`.

### Cloudflare Pages with a separate search server

Keep the website on Pages. Run `server.mjs` with `registrar.mjs` and `brief.mjs` on the fixed-IP host. Expose only `GET /api/domains` over HTTPS through its reverse proxy. Set a random `DOMAIN_SEARCH_TOKEN` on the server before exposing it. Keep the three `DNA_*` settings exclusively on that host.

On Pages set `DOMAIN_SEARCH_ORIGIN` to the server's HTTPS origin and add the matching `DOMAIN_SEARCH_TOKEN` as an encrypted secret. Use a separate origin from the public website. Deploy from the project root with Wrangler, pointing it at a directory containing only the public assets. Wrangler bundles `functions/api/domains.js` separately. Do not upload the project root as static files.

Check `/api/domains?label=example` on the website. A live response has `source` set to `registrar` and only the two availability states. Missing settings, test mode or an upstream failure leave the browser on preliminary DNS checks. No registration or payment endpoint is exposed.

## Fulfil an approved registration request

Confirm the exact spelling, costs, terms and registrant details with the customer. Verify payment separately. Create or verify the customer's contact in the reseller panel and confirm their two nameservers. The command below uses that contact for all four roles. Substitute the real values and use sandbox details for testing.

```text
node register.mjs DOMAIN CONTACT_HANDLE MAX_USD NS1 NS2
```

Typing the domain again in live mode authorises a paid one-year registration. The command checks availability and the quoted wholesale USD price immediately before submitting. The limit is checked locally, not enforced by the registry. Handle premium names, documents and nonstandard terms in the panel. Check any pending or uncertain result there before retrying. Verify activation and record the renewal date. This site does not manage renewals.

[Authentication](https://www.domainnameapi.com/docs/getting-started/authentication/) · [Availability](https://www.domainnameapi.com/docs/domains/availability/) · [Registration](https://www.domainnameapi.com/docs/domains/register/)
