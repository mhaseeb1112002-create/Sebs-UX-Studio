# Sebs UX Studio website

Static site (HTML + CSS + vanilla JS) built from the Figma file **Sebs UX Studio — Brand System**
(`1VjXrP7BA8YLCQAQIBxT9y`). No framework and no runtime dependencies.

```bash
npm run build     # src/ -> dist/
npm run serve     # build + static server on :4173
npm run audit     # screenshots + overflow/console checks at the 10 test widths
node scripts/interact.mjs   # interaction tests (nav, menu, FAQ, funnel, carousel, filters, 404)
```

Playwright is only needed for `audit` / `interact` (`require('playwright')` must resolve).

## Docs

`docs/` holds working notes that are not part of the built site:

- `positioning-and-plan.md`: positioning, audit findings, 30-day plan, claims rules and open decisions.
- `home-copy-v2.md`: earlier mistake-led copy proposal, kept as history. The shipped home page follows the Figma file.
- `evidence-sheet.md` and `.csv`: researched claims with source, reliability and how to use each.

## Pages / routes (from the Figma "Developer handoff" sheet)

| Route | Source |
|---|---|
| `/` | Landing — Desktop 1440 / Mobile 390 / Mobile menu |
| `/work/`, `/work/e-commerce/`, `/work/gov-tech/`, `/work/ed-tech/` | Work — Desktop 1440 (+ filter variants) |
| `/work/meemi-art-design-system/`, `/work/iris-tax-filing-redesign/`, `/work/apply-one-admissions-app/`, `/work/str-academy-landing-page/`, `/work/discover-pakistan-tourism-redesign/` | Case study frames (content in `scripts/cases-data.mjs`) |
| `/404` | Not designed in Figma; built on the Work layout as the handoff sheet says |

The **Admin** page in Figma is marked "design only" in the handoff sheet and is not part of the public site.

## Layout

```
src/styles/   tokens.css (Figma variables) · base · components · sections · work
src/partials/ nav, hero, industries, problem, services, audit, about, process, faq, cta, footer …
src/js/main.js  all interactions (motion tokens from the handoff sheet, prefers-reduced-motion respected)
scripts/      build.mjs, pages.mjs, templates.mjs, cases-data.mjs, faq-data.mjs, audit/interact/serve
              tw2html.py + gen-industries.py: one-off converter that turned the Figma-generated artwork
              markup (industry cards) into plain HTML/CSS
AUDIT.md      Figma-vs-implementation audit report
```

## Breakpoints

From the handoff sheet: **≥1280** 1200px max content + 120px side padding, **768–1279** 40px padding / 2-col
cards (hero stacks below 1024), **≤767** 20px padding / 1 col. Between 1024 and 1439 the hero composition scales
to its column; 1280–1439 trims a few fixed Figma widths so nothing wraps awkwardly.

## Images

Project art lives in `src/assets/work/` as `<slug>-card|cover|screen-1|screen-2|flow.webp` (exported from the Figma file).
Still missing: the OG link-preview image `src/assets/og.png` (1200×630). The founder photo is `src/assets/founder.webp`.
If a file is missing the build falls back to a labelled placeholder, so nothing breaks.

## Going live (GitHub Pages)

`.github/workflows/deploy.yml` builds and deploys `dist/` to GitHub Pages on every push to `main` (and the working branch).

1. **Settings → Pages → Source: GitHub Actions** (one-time).
2. Push. The site appears at `https://<owner>.github.io/<repo>/`. The workflow sets `BASE_PATH` so all asset/link paths work under that sub-path.
3. **Custom domain:** defaults to `https://sebsuxstudio.com`; override with repository variable `SITE_URL` (Settings → Secrets and variables → Actions → Variables) and re-run the workflow. Paths switch to the domain root and a `CNAME` file is written.
   DNS: apex → A records `185.199.108.153`, `.109.153`, `.110.153`, `.111.153`; `www` → CNAME `<owner>.github.io`. Then tick **Enforce HTTPS**.

Build env: `SITE_URL` (canonical/OG/sitemap/JSON-LD), `BASE_PATH` (sub-path hosting), `CNAME=1` (write CNAME file).
Other hosts (Netlify/Vercel/Cloudflare Pages): build `npm run build`, output `dist`, env `SITE_URL`.

## Free checklist email (optional)

The "Free audit checklist" form on the home page (`#checklist`) validates the email in the browser and then posts it to an endpoint you choose.

1. Pick a service that can receive a form POST and send an automatic reply with the PDF attached (for example a form service with an auto-responder, ConvertKit or Mailchimp form URLs, or a small serverless function that calls Resend).
2. In the GitHub repository go to Settings, Secrets and variables, Actions, Variables, and add `CHECKLIST_ENDPOINT` with the full URL.
3. Push to deploy. The build adds the endpoint to the form and to the page's `connect-src` rule automatically.

The form posts `email`, `subscribe` (true or false), `source=checklist` and `tag=checklist-pdf` as a normal form post. With Kit (free plan), create a form with an incentive email that links to `https://sebsuxstudio.com/assets/Sebs-Onboarding-KYC-UX-Audit-Checklist.pdf` and use its form URL as `CHECKLIST_ENDPOINT` (Kit's own form field is `email_address`, so use a small relay or Kit's embed form action if it rejects `email`).

On success the visitor gets the PDF straight away. If the endpoint is empty or fails, the form shows "Couldn't send right now" with the download link, so nobody is left without the PDF.

## Analytics (GA4, consent first)

`GA_ID` (default `G-FVF8TRDVEZ` in `.github/workflows/deploy.yml`, overridable with the repository variable `GA_ID`) switches on Google Analytics 4 and the cookie banner. Leave the ID out and there is no banner and no analytics.

- Consent Mode v2: all four signals start as denied. The Google tag is not loaded at all until the visitor presses Accept (so Decline means no hits). The choice is stored in `localStorage` (`sebs-consent`) and can be changed with "Cookie settings" in the footer; declining removes the `_ga` cookies.
- Events: `generate_lead` (`form_name`: `project_request` for /start/ or `checklist`; sent only after Formspree confirms), `book_audit_click` (`button_location`: nav, hero, mistakes, audit, services, closing, footer, 404), `checklist_download`, `email_click`. No personal data is sent.
- Mark `generate_lead` and `book_audit_click` as Key events in GA4.
- The build adds the Google hosts to the page's Content Security Policy only when `GA_ID` is set.

## Redesign (Nov 2026): header, footer and the `cx` page system

- `src/partials/cx-header.html` and `cx-footer.html` are the shared header and footer on every page (the old `nav` and `footer` partials just include them). The nav links come from `navFor()` in `scripts/build.mjs`: the home page has anchor links, every other page shares Services · Case studies · Guides · About.
- Redesigned pages set `pageClass: 'cx'` and use `src/styles/redesign.css`. Everything for those pages is scoped under `body.cx`; the header and footer styles are global. Classes starting `cx-`, `hx-` (hero story) or `ui-` come from the design files.
- Home: `src/pages/home.html`. UX audit: `src/pages/ux-audit.html` (built through the `custom: 'ux-audit'` entry in `scripts/content-pages.mjs`). Behaviour (menu, hero story, calculator, reveal) is in `src/js/main.js`.
- GitHub Pages cannot send a 301, so `REDIRECTS` in `scripts/build.mjs` writes small pages that redirect at once with a canonical link: `/services/onboarding-kyc-audit/` to `/services/ux-audit/`, `/about/` to `/#about`, `/faq/` to `/#faq`.
- Events: `book_audit_click` (`data-ba`) and `book_call_click` (`data-bc`) with a `button_location`.

## Owner login (optional)

An email-code login for one account (the owner). It stays off until two repository variables are set, so nothing
changes on the live site and the footer "Owner log in" link does not appear before then. Pages: `/admin/login/` and `/admin/`.
The dashboard is a shell with no data yet.

Setup with Supabase (free plan):

1. Create a project at supabase.com.
2. Authentication, Sign In / Providers: keep Email on and turn **off** "Allow new users to sign up".
3. Authentication, Users: **Add user** with your email only (create it with a random password you will not use).
4. Authentication, Email Templates, Magic Link: put `{{ .Token }}` in the message, for example `Your Sebs Admin sign-in code: {{ .Token }}`.
5. Authentication, URL Configuration: set Site URL to `https://sebsuxstudio.com`.
6. Project Settings, API: copy the **Project URL** and the **anon public** key. Never use the `service_role` key.
7. GitHub, Settings, Secrets and variables, Actions, **Variables**: add `SUPABASE_URL` and `SUPABASE_ANON_KEY`, then re-run the deploy workflow.
8. For daily use add your own SMTP sender in Supabase (Authentication, SMTP). The built-in sender is rate limited and meant for testing.

The login page only sends codes to existing accounts and answers the same way for any email. The browser pages are not
a security boundary: any stored data must be protected with row level security in Supabase.
