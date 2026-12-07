# GSR Technocraft – Official Website

**IT | AI | ALL PROJECTS**

The corporate website for GSR Technocraft has two parts:

- **Frontend:** React 19, TypeScript, Vite and Tailwind CSS v4. Every page is prerendered to static HTML.
- **Backend:** a small Node/Express service that handles the contact form and can also serve the built site.

---

## 1. What is included

**Pages (17 prerendered routes, plus a 404 page)**

| Route | Page |
|---|---|
| `/` | Home: hero, intro, 9 services (AI and WhatsApp featured), AI spotlight, Why Choose Us, Industries, Process, Technologies, call to action, contact form |
| `/about` | About, mission, vision and values |
| `/services` | Overview of all services |
| `/services/ai-solutions` | AI & Intelligent Automation |
| `/services/whatsapp-automation` | WhatsApp AI Automation |
| `/services/mobile-app-development` | Mobile App Development |
| `/services/web-development` | Website & Web Application Development |
| `/services/crm-development` | CRM Development |
| `/services/ecommerce-development` | E-commerce Development |
| `/services/custom-software-development` | Custom Software & Enterprise Solutions |
| `/services/cybersecurity` | Cybersecurity Solutions |
| `/services/surveillance-solutions` | Surveillance & Security Technology |
| `/industries` | Industries served, with example solutions |
| `/our-process` | The 7-step delivery process |
| `/contact` | Contact form, details, WhatsApp and map. `?service=<slug>` pre-selects a service |
| `/privacy-policy` | Privacy Policy |
| `/terms-and-conditions` | Terms and Conditions |

**Each service page includes:**

- Hero and introduction.
- Problems solved, what we offer, and benefits.
- Technologies, a process outline and FAQs.
- A contact call to action and related services.

The copy on every service page is written specifically for that service.

**Features on every page**

- **Header and footer:** a sticky header with a Services dropdown (keyboard accessible, plus a mobile menu) and a four-column footer.
- **WhatsApp:** a floating WhatsApp button that opens a pre-filled message.

**SEO**

- **Head tags:** a unique title, meta description and canonical URL for each page, plus Open Graph and Twitter tags.
- **Structured data (JSON-LD):**
  - Organization and WebSite.
  - BreadcrumbList.
  - Service and FAQPage on service pages.
  - ItemList and HowTo where they apply.
- **Crawling:** `sitemap.xml` and `robots.txt` are generated at build time.
- **No JavaScript needed to read pages:** the HTML is fully prerendered.

**Contact form**

- **Validation:** React Hook Form with Zod. The same schema is used in the browser and on the server.
- **Spam protection:**
  - A honeypot field.
  - A 3-second minimum fill time and a 24-hour form expiry.
  - A limit on the number of links in a message.
  - Optional Cloudflare Turnstile.
  - Rate limiting by IP address.
  - A 20 KB limit on the request body.
- **Honest messages:** the form shows a success message only after the email has actually been accepted by the SMTP server.
  - If email is not configured, the API returns `503` and the visitor is asked to email or WhatsApp instead.

**Security**

- **Headers:** a Helmet Content-Security-Policy (the single inline script is allowed by its hash), HSTS in production, a Permissions-Policy, `X-Content-Type-Options`, a Referrer-Policy and frame protection.
- **Secrets:** all secrets are read from environment variables on the server. The frontend bundle contains no secrets.

**Accessibility**

- Semantic landmarks and a skip link.
- Visible focus styles and correct form error attributes (`aria-*`).
- Exactly one `<h1>` per page.
- `prefers-reduced-motion` is respected.

---

## 2. Requirements

- Node.js **20.19 or newer** (22 LTS recommended).
- npm 10 or newer.

## 3. Local development

```bash
npm install
cp .env.example .env          # then edit values (see section 5)

# terminal 1 – the website with hot reload (http://localhost:5173)
npm run dev

# terminal 2 – the contact API (http://localhost:8787); Vite proxies /api to it
npm run dev:api
```

If SMTP is not configured, the contact form returns the honest "temporarily unavailable" message.

**Testing email locally**

- Point `SMTP_HOST` and `SMTP_PORT` at a local catcher such as MailHog, Mailpit or `smtp4dev`.
- Set `SMTP_SECURE=false` and leave `SMTP_USER`/`SMTP_PASS` empty.

## 4. Production build

```bash
npm run build     # type-check → client build → SSR build → prerender all routes
npm start         # serves dist/ and /api on PORT (default 8787)
```

- `npm run build` writes a fully static site to `dist/`.
  - It contains one `index.html` per route, plus `404.html`, `sitemap.xml`, `robots.txt` and the hashed assets.
- **Set `VITE_SITE_URL` before building.** Canonical URLs, Open Graph URLs, structured data and the sitemap are generated from it.
  - The build prints a warning if it is not set.

## 5. Environment variables

`.env.example` documents every variable.

- **`VITE_*` variables** are *public*: they are built into the static site.
- **All other variables** are *secret or runtime* settings. Set them only on the server host, in its dashboard. Never put them in git or in frontend code.

| Variable | Where | Required | Purpose |
|---|---|---|---|
| `VITE_SITE_URL` | build | **Yes** | Production domain, `https://www.gsrtechnocraft.in`. Used for canonicals, OG tags, schema and the sitemap |
| `VITE_API_URL` | build | No | API base URL. Leave empty when `/api` is on the same origin |
| `VITE_TURNSTILE_SITE_KEY` | build | No | Cloudflare Turnstile site key. Empty = disabled |
| `VITE_STATIC_ONLY` | build | Static hosting only | `true` for hosts without our server (GitHub Pages): page URLs get a trailing slash and the CSP is added as a meta tag |
| `VITE_FORM_ENDPOINT` | build | No | Hosted form service URL (e.g. `https://formspree.io/f/…`), used instead of `/api/contact` |
| `NODE_ENV` | server | Yes | `production` (turns on HSTS and production behaviour) |
| `PORT` | server | No | Defaults to `8787`. Most hosts set this automatically |
| `SERVE_STATIC` | server | No | `true` = Express also serves `dist/` (single-service deployment) |
| `TRUST_PROXY` | server | Yes, behind a proxy | Number of proxies in front of the app (Render/Railway = `1`). Needed for correct rate limiting |
| `ALLOWED_ORIGINS` | server | Only for a split deployment | Comma-separated origins allowed to call the API cross-origin |
| `RATE_LIMIT_WINDOW_MINUTES` / `RATE_LIMIT_MAX` | server | No | Contact-form limit. Default: 5 requests per 15 minutes per IP |
| `SMTP_HOST` / `SMTP_PORT` / `SMTP_SECURE` | server | **Yes** | SMTP server settings |
| `SMTP_USER` / `SMTP_PASS` | server | **Yes** (secret) | SMTP login |
| `MAIL_FROM` | server | **Yes** | Sender address. It must be verified with your email provider |
| `MAIL_TO` | server | **Yes** | Inbox that receives enquiries (`gsrtechnocraft@gmail.com`) |
| `TURNSTILE_SECRET_KEY` | server | No (secret) | Turnstile secret. Set it together with the site key |

### Email (SMTP) options

Any SMTP provider works. Enquiries are sent with `Reply-To` set to the visitor's email, so you can reply directly.

| Provider | Host / port | Notes |
|---|---|---|
| Brevo, Postmark, Resend, Amazon SES | provider's SMTP host, port 587 | Verify your domain (SPF/DKIM) and use `no-reply@<your domain>` as `MAIL_FROM` |
| Zoho Mail / Google Workspace | `smtp.zoho.in` or `smtp.gmail.com`, port 587 | Use a mailbox on your domain |
| A personal Gmail account | `smtp.gmail.com`, port 587 | Requires 2-step verification and a Google **App Password** (never the normal password). `MAIL_FROM` must be the same Gmail address. Fine for low volume |

**Check email after deploying**

- `GET /api/health` returns `{ "ok": true, "mail": "configured" }` when SMTP variables are set.
- Then submit a real test enquiry from the live site.

### Optional: Cloudflare Turnstile

1. Create a Turnstile widget for your domain at dash.cloudflare.com.
2. Set `VITE_TURNSTILE_SITE_KEY` (at build time) and `TURNSTILE_SECRET_KEY` (on the server).
3. Rebuild and redeploy. The widget appears on the form, and the server verifies every token.

---

## 6. Deployment

Pick **one** of the options below. The site is currently set up for **GitHub Pages**, which is free.

### GitHub Pages (free – the current setup)

The workflow `.github/workflows/deploy-pages.yml` builds the site in **static mode** (`VITE_STATIC_ONLY=true`) and publishes it every time code is pushed to `main`. In static mode there is no Express server, so:

- **Page addresses end in a slash** (`/about/`), which matches how GitHub Pages serves folders. Canonical URLs, the sitemap and structured data use that form. Links without the slash are redirected automatically.
- **Security headers:** the Content-Security-Policy is delivered as a `<meta>` tag. GitHub Pages provides HTTPS itself (tick **Enforce HTTPS**). Custom HTTP headers, such as HSTS and frame protection, cannot be set on GitHub Pages.
- **The contact form uses a form service:**
  - **With `FORM_ENDPOINT` set:** enquiries are sent to a hosted form service such as [Formspree](https://formspree.io), which emails them to you. The form shows "sent" only after the service confirms it.
  - **Without it:** the form asks the visitor to send the enquiry on WhatsApp or by email, with their details already filled in. It never claims something was sent.

**One-time setup (done by the repository owner)**

1. In the repository, open **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
2. Under **Settings → Pages → Custom domain**, enter `www.gsrtechnocraft.in` and save.
3. At your domain registrar, add these DNS records:

   | Type | Name | Value |
   |---|---|---|
   | `CNAME` | `www` | `gunasaikrishna.github.io` |
   | `A` | `@` | `185.199.108.153` |
   | `A` | `@` | `185.199.109.153` |
   | `A` | `@` | `185.199.110.153` |
   | `A` | `@` | `185.199.111.153` |

   Remove any other `A`/`CNAME` records for `@` and `www`. GitHub then redirects `gsrtechnocraft.in` to `www.gsrtechnocraft.in`.
4. Once the DNS check passes (minutes to a few hours), tick **Enforce HTTPS** on the same page.
5. Open **Actions → Deploy to GitHub Pages → Run workflow**, or push any change, to publish.

Until the custom domain is connected, the `…github.io/GSRTechnoCraft/` address shows the site **without styling**. That is expected, because the site is built for the root of its own domain.

**Turning on email delivery for the contact form (free)**

1. Sign up at formspree.io with `gsrtechnocraft@gmail.com`, create a form, and confirm the email Formspree sends you.
2. Copy the form's endpoint, e.g. `https://formspree.io/f/abcdwxyz`. It is a public address, not a secret.
3. In the repository, open **Settings → Secrets and variables → Actions → Variables** and add a variable named `FORM_ENDPOINT` with that endpoint as its value.
4. Re-run the workflow. Any service that accepts JSON posts in the same way also works.

Free form-service plans have a monthly submission limit; check the current limit on the service's pricing page.

### Option A: a single Render web service

`render.yaml` deploys the website and the API as one Node service.

1. Push this project to a GitHub (or GitLab) repository.
2. In Render, go to **New → Blueprint** and select the repository. Render reads `render.yaml`.
3. In the service's **Environment** tab, fill in the variables marked `sync: false`:
   - `VITE_SITE_URL`
   - `SMTP_*`
   - `MAIL_FROM`
   - optionally the Turnstile keys
4. Deploy. The health check is `/api/health`.
5. Open the `*.onrender.com` URL and test the pages and the contact form.

Railway, Fly.io or any VPS also work:
- Build with `npm ci --include=dev && npm run build`.
- Start with `npm start`.
- Use the same environment variables.

### Option B: static frontend on Vercel or Netlify, API on Render

1. Deploy the API on Render as in Option A. `SERVE_STATIC` can stay `true`.
2. In `vercel.json` **or** `netlify.toml`, replace `REPLACE-WITH-YOUR-API-HOST` with the API's host, e.g. `gsr-technocraft.onrender.com`.
   - The `/api/*` requests are then proxied on the same origin, so no CORS settings are needed.
3. Import the repository into Vercel or Netlify:
   - Build command: `npm run build`
   - Output directory: `dist`
4. Set `VITE_SITE_URL` (and optionally `VITE_TURNSTILE_SITE_KEY`) in the Vercel/Netlify project settings.

Both config files already include clean URLs, security headers and long-term caching for `/assets/*`.

## 7. Connecting the custom domain

You need access to the **DNS settings at the domain registrar** (GoDaddy, Hostinger, Namecheap, Cloudflare and so on). Nobody needs your registrar password: you can add the records yourself.

1. In the hosting dashboard, add both `www.<domain>` and `<domain>` as custom domains:
   - Render: **Settings → Custom Domains**
   - Vercel/Netlify: **Domains**
2. The host then shows the exact DNS records to create. They are usually:

   | Type | Name | Value |
   |---|---|---|
   | `CNAME` | `www` | the host's target (e.g. `gsr-technocraft.onrender.com`, `cname.vercel-dns.com`, or `<site>.netlify.app`) |
   | `A` (or `ALIAS`/`ANAME`) | `@` | the IP address(es) the host shows |

3. Add these records at the registrar. Remove any old `A` or `CNAME` records for `@` and `www` that point elsewhere.
4. Wait for DNS to propagate (minutes to a few hours). The host then issues a free SSL certificate (Let's Encrypt) automatically.
5. Make `www` the primary domain and redirect the bare domain to it. The other way round also works, but `VITE_SITE_URL` must match whichever you choose.
6. Set `VITE_SITE_URL` to the final URL and **redeploy**, so canonicals and the sitemap use the real domain.
7. Submit `https://<domain>/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
8. If you send email from your domain, add your email provider's SPF/DKIM (and DMARC) records at the registrar too.

---

## 8. Project structure

```
assets/brand/            original logo files (source of truth – do not edit)
public/                  static files copied as-is (brand assets, favicons, manifest, og-image.jpg)
scripts/
  generate-brand-assets.py   crops/optimises the original logos into public/brand + favicons
  prerender.js               renders every route to dist/<route>/index.html + sitemap/robots
server/                  Express API: config.js, mailer.js, contact.js, index.js
shared/contact-schema.js Zod schema shared by the form and the API
src/
  config/site.ts         company details, URLs, navigation  ← edit contact details here
  data/services.ts       service list (titles, cards, nav)
  data/serviceDetails.ts long-form content for each service page
  data/company.ts        differentiators, industries, process, technologies, values
  components/            layout, sections, forms, ui, seo
  pages/                 one file per page
  lib/seo.ts             head tags + JSON-LD builders
  entry-server.tsx       route list + prerender entry
render.yaml, vercel.json, netlify.toml   deployment configs
```

**Editing content**

- Most text lives in `src/data/*` and `src/config/site.ts`.
- After editing, run `npm run build` to check that everything compiles and prerenders.

**Regenerating brand assets** (only if the original logos change; needs Python with Pillow):

```bash
python scripts/generate-brand-assets.py
```

The logos are only cropped and their white background removed. They are never redrawn, stretched or recoloured.

---

## 9. Test results (local production build)

**Build**
- `npm run typecheck` and `npm run build` pass.
- All 17 routes and the 404 page are prerendered to complete HTML.

**Contact API**
- Valid enquiry → `200`, and the email was delivered to a local SMTP catcher with the correct From, To, Reply-To and subject.
- Rejected requests:
  - Invalid fields, honeypot filled, or submitted too fast → `422`.
  - Bad JSON → `400`.
  - Wrong content type → `415`.
  - Too many requests → `429`.
- SMTP not configured → `503` with an honest message.

**Browser checks**
- Validation errors appear on the form, and a real submission shows the success message.
- There are no console or hydration errors.
- At 375 px wide, no page scrolls horizontally.
- The mobile menu and the Services dropdown work.
- Client-side navigation updates the title, canonical and JSON-LD.
- `/does-not-exist` returns `404` with `noindex`.

**Lighthouse (home page, local)**

| | Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|---|
| Mobile | 96 | 100 | 96 | 100 |
| Desktop | 99 | 97 | 96 | 100 |

- The desktop accessibility issue (a touch target) has been fixed since that run but has not been re-measured.
- Re-run Lighthouse on the live domain after deployment, because real scores depend on the host and CDN.

---

## 10. Please confirm before launch

These items were deliberately left factual and minimal. Nothing was invented.

1. **Domain:** the site is set up for `https://www.gsrtechnocraft.in` (www as the main address, the bare domain redirects to it). If you prefer the bare domain, change `VITE_SITE_URL` and the redirect direction.
2. **Business address:** only the Google Maps link was provided.
   - The site shows "Andhra Pradesh, India", taken from the map location (`locationLabel` in `src/config/site.ts`). Please confirm or correct it.
   - `LocalBusiness` schema has **not** been added. Add it only once a full, verified postal address is available.
3. **Technologies:** the technology groups in `src/data/company.ts` and on each service page are common, reasonable choices. Remove anything the team does not actually use.
4. **Cybersecurity scope:** the copy describes secure development, hardening, security assessments and monitoring. It does **not** claim certifications.
   - Remove anything (for example vulnerability assessments) that the company is not authorised or qualified to offer.
5. **Legal pages:** the Privacy Policy and Terms are a sensible starting point, written with India's DPDP Act 2023 and IT Act 2000 in mind. Have them reviewed by a legal professional.
6. **No statistics, testimonials, client logos, awards, certifications, founding year or team size** appear anywhere. Add real ones later if you want them.
