// Static site builder: partials + page configs -> dist/
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { execSync } from 'node:child_process';
import path from 'node:path';
const root = path.resolve(import.meta.dirname, '..');
const src = p => path.join(root, 'src', p);
const dist = path.join(root, 'dist');
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });
const BASE = (process.env.BASE_PATH || '').replace(/\/$/, ''); // '' for a domain root, '/repo' for github.io/repo
const SITE = (process.env.SITE_URL || 'https://sebsuxstudio.com').replace(/\/$/, '');

const ADMIN_URL = (process.env.SUPABASE_URL || '').replace(/\/$/, '');
const ADMIN_KEY = process.env.SUPABASE_ANON_KEY || '';
const ADMIN_ON = !!(ADMIN_URL && ADMIN_KEY); // owner login pages and the footer link exist only when both are set
const CK_ENDPOINT = process.env.CHECKLIST_ENDPOINT || ''; // optional: where the free-checklist form posts the email
const ST_ENDPOINT = process.env.START_ENDPOINT || ''; // optional: where the /start/ request form posts
const origins = [...new Set([CK_ENDPOINT, ST_ENDPOINT].filter(Boolean).map(u => new URL(u).origin))];
const CK_ORIGIN = origins.join(' ');
const GA_RAW = (process.env.GA_ID || '').trim(); // optional: GA4 measurement ID, loaded only after the visitor accepts analytics cookies
const GA_ID = /^G-[A-Z0-9]{4,20}$/.test(GA_RAW) ? GA_RAW : '';
const GA_ON = !!GA_ID;
const CLARITY_RAW = (process.env.CLARITY_ID || '').trim(); // optional: Microsoft Clarity project ID, loaded only after Accept (same banner as GA4)
const CLARITY_ID = GA_ON && /^[a-z0-9]{6,20}$/.test(CLARITY_RAW) ? CLARITY_RAW : '';
const CF_RAW = (process.env.CF_BEACON_TOKEN || '').trim(); // optional: Cloudflare Web Analytics token (cookie-free, counts every visit). Anything but a 32-character token (for example "off") turns it off.
const CF_TOKEN = /^[a-f0-9]{32}$/.test(CF_RAW) ? CF_RAW : '';
const CF_ON = !!CF_TOKEN;
import { BUMP_DATE, BUMP_ROUTES, BUMP2_DATE, BUMP2_ROUTES, BUMP3_DATE, BUMP3_ROUTES, BUMP4_DATE, BUMP4_ROUTES, BUMP5_DATE, BUMP5_ROUTES, BUMP6_DATE, BUMP6_ROUTES, BUMP7_DATE, BUMP7_ROUTES } from './lastmod-bump.mjs';
const SITE_DATE = '2026-11-17'; // lastmod for pages without their own date: the last site-wide content change. Pages set their own (guides: published).
const OWNER_LINK = ADMIN_ON ? ' · <a href="/admin/login/" rel="nofollow">Owner log in</a>' : '';
const read = p => fs.readFileSync(src(p), 'utf8');
const partial = n => read(`partials/${n}.html`);
const include = html => html.replace(/\{\{>\s*([\w-]+)\s*\}\}/g, (_, n) => include(partial(n)));

// shared inline icons (Figma exports, currentColor so they inherit)
export const icons = {
  star: '<svg class="ic-star" width="18" height="18" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.8l2.55 5.36 5.85.8-4.27 4.1 1.07 5.82L10 15.1l-5.2 2.78 1.07-5.82-4.27-4.1 5.85-.8L10 1.8z" fill="currentColor"/></svg>',
  arrow: '<svg class="ic-arrow" width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 10h12M11.25 5.25 16 10l-4.75 4.75" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  ext: '<svg class="ic-arrow ic-ext" width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M6 14 14 6M7.5 5.75H14.25V12.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  check: '<svg class="ic ic-check" width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M7.875 13.0835L15.4376 5.521C15.5626 5.396 15.7119 5.3335 15.8855 5.3335C16.0591 5.3335 16.2084 5.396 16.3334 5.521C16.4584 5.646 16.5209 5.7953 16.5209 5.96891C16.5209 6.14252 16.4584 6.29183 16.3334 6.41683L8.31256 14.4377C8.18756 14.5627 8.04173 14.6252 7.87506 14.6252C7.70839 14.6252 7.56256 14.5627 7.43756 14.4377L3.64589 10.646C3.52089 10.521 3.46187 10.3717 3.46881 10.1981C3.47575 10.0245 3.54173 9.87516 3.66673 9.75016C3.79173 9.62516 3.94103 9.56266 4.11464 9.56266C4.28825 9.56266 4.43756 9.62516 4.56256 9.75016L7.87506 13.0835Z" fill="currentColor"/></svg>',
  search: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M11 18C14.866 18 18 14.866 18 11C18 7.13401 14.866 4 11 4C7.13401 4 4 7.13401 4 11C4 14.866 7.13401 18 11 18Z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M20 20L16 16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  pen: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 20H8L19 9L15 5L4 16V20Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M13 7L17 11" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  team: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="9" cy="8" r="3" stroke="currentColor" stroke-width="2"/><path d="M3.5 19c.5-3 2.6-5 5.5-5s5 2 5.5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="17" cy="9" r="2.3" stroke="currentColor" stroke-width="2"/><path d="M16 14.2c2.4-.3 4.1 1.2 4.6 4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  sparkle: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3L13.8 8.2L19 10L13.8 11.8L12 17L10.2 11.8L5 10L10.2 8.2L12 3Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  close: '<svg width="44" height="44" viewBox="0 0 44 44" fill="none" aria-hidden="true"><path d="M11 11L33 33M33 11L11 33" stroke="currentColor" stroke-width="1.5"/></svg>',
  phone: '<svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true"><path d="M8.25 3.6665H4.58333C4.0971 3.6665 3.63079 3.85966 3.28697 4.20347C2.94315 4.54729 2.75 5.01361 2.75 5.49984C2.9673 9.07551 4.48571 12.448 7.01876 14.9811C9.55181 17.5141 12.9243 19.0325 16.5 19.2498C16.9862 19.2498 17.4525 19.0567 17.7964 18.7129C18.1402 18.3691 18.3333 17.9027 18.3333 17.4165V13.7498L13.75 11.9165L12.375 14.2082C10.3844 13.2265 8.77338 11.6154 7.79167 9.62484L10.0833 8.24984L8.25 3.6665Z" stroke="currentColor" stroke-width="1.60417" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  scan: '<svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true"><path d="M2.75 6.41667V4.58333C2.75 4.0971 2.94315 3.63079 3.28697 3.28697C3.63079 2.94315 4.0971 2.75 4.58333 2.75H6.41667M15.5833 2.75H17.4167C17.9029 2.75 18.3692 2.94315 18.713 3.28697C19.0568 3.63079 19.25 4.0971 19.25 4.58333V6.41667M19.25 15.5833V17.4167C19.25 17.9029 19.0568 18.3692 18.713 18.713C18.3692 19.0568 17.9029 19.25 17.4167 19.25H15.5833M6.41667 19.25H4.58333C4.0971 19.25 3.63079 19.0568 3.28697 18.713C2.94315 18.3692 2.75 17.9029 2.75 17.4167V15.5833" stroke="currentColor" stroke-width="1.60417" stroke-linecap="round" stroke-linejoin="round"/><path d="M11 13.75C12.5188 13.75 13.75 12.5188 13.75 11C13.75 9.48122 12.5188 8.25 11 8.25C9.48122 8.25 8.25 9.48122 8.25 11C8.25 12.5188 9.48122 13.75 11 13.75Z" stroke="currentColor" stroke-width="1.60417" stroke-linecap="round" stroke-linejoin="round"/><path d="M14.6667 14.6665L12.925 12.9248" stroke="currentColor" stroke-width="1.60417" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  select: '<svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true"><path d="M11 17.4167L17.4167 11L20.1667 13.75L13.75 20.1667L11 17.4167Z" stroke="currentColor" stroke-width="1.60417" stroke-linecap="round" stroke-linejoin="round"/><path d="M16.5 11.9168L15.125 5.04183L1.83331 1.8335L5.04165 15.1252L11.9166 16.5002L16.5 11.9168Z" stroke="currentColor" stroke-width="1.60417" stroke-linecap="round" stroke-linejoin="round"/><path d="M1.83331 1.8335L8.78715 8.78733" stroke="currentColor" stroke-width="1.60417" stroke-linecap="round" stroke-linejoin="round"/><path d="M10.0833 11.9167C11.0959 11.9167 11.9167 11.0959 11.9167 10.0833C11.9167 9.07081 11.0959 8.25 10.0833 8.25C9.07081 8.25 8.25 9.07081 8.25 10.0833C8.25 11.0959 9.07081 11.9167 10.0833 11.9167Z" stroke="currentColor" stroke-width="1.60417" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  pkg: '<svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true"><path d="M14.6666 14.6668L16.5 16.5002L20.1666 12.8335" stroke="currentColor" stroke-width="1.60417" stroke-linecap="round" stroke-linejoin="round"/><path d="M19.25 9.1669V7.33357C19.2497 7.01207 19.1648 6.69631 19.0039 6.41797C18.843 6.13962 18.6118 5.90849 18.3333 5.74774L11.9167 2.08107C11.638 1.92016 11.3218 1.83545 11 1.83545C10.6782 1.83545 10.362 1.92016 10.0833 2.08107L3.66667 5.74774C3.38824 5.90849 3.15698 6.13962 2.99609 6.41797C2.8352 6.69631 2.75033 7.01207 2.75 7.33357V14.6669C2.75033 14.9884 2.8352 15.3042 2.99609 15.5825C3.15698 15.8608 3.38824 16.092 3.66667 16.2527L10.0833 19.9194C10.362 20.0803 10.6782 20.165 11 20.165C11.3218 20.165 11.638 20.0803 11.9167 19.9194L13.75 18.8744" stroke="currentColor" stroke-width="1.60417" stroke-linecap="round" stroke-linejoin="round"/><path d="M3.02502 6.4165L11 10.9998L18.975 6.4165" stroke="currentColor" stroke-width="1.60417" stroke-linecap="round" stroke-linejoin="round"/><path d="M11 20.1667V11" stroke="currentColor" stroke-width="1.60417" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  burger: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 8H21M3 16H21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
};
const subst = (html, vars) => html.replace(/\{\{icon:(\w+)\}\}/g, (_, n) => icons[n] ?? '').replace(/\{\{(\w+)\}\}/g, (m, k) => vars[k] ?? m);

const COOKIE_OFF = 'This website does not use cookies or analytics. It is hosted on GitHub Pages, which may keep basic server logs such as your IP address, as any web host does.';
const COOKIE_ON = 'This website uses Google Analytics 4 to count which pages are visited, but only if you press Accept on the cookie banner. Until then no analytics script is loaded and no analytics cookies are set. If you accept, Google sets cookies named _ga and _ga_ followed by an ID, and receives page views, your approximate location and device details. I turn off advertising features and do not send names or email addresses. Your choice is saved in your browser. You can change it at any time with "Cookie settings" in the footer; declining removes the cookies. The site is hosted on GitHub Pages, which may keep basic server logs such as your IP address, as any web host does.';
const CLARITY_NOTE = 'If you accept cookies, I also use Microsoft Clarity to see how visitors use the site, such as clicks, scrolling and page visits. What you type in forms is hidden. Microsoft processes this data.';
const CF_LINE = 'This website uses Cloudflare Web Analytics to count visits. It does not use cookies or collect personal data.';
const COOKIE_NOTE = CF_ON ? (GA_ON ? COOKIE_ON + ' ' + CF_LINE : CF_LINE + ' The site is hosted on GitHub Pages, which may keep basic server logs such as your IP address, as any web host does.') : (GA_ON ? COOKIE_ON : COOKIE_OFF);
const consentInit = "try{if(!localStorage.getItem('sebs-consent'))document.documentElement.classList.add('cc-need')}catch(e){document.documentElement.classList.add('cc-need')}";

// header navigation: the home page has its own anchor links; every other page shares four links. aria-current marks the section.
const CHEV = '<svg class="hd-ic" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" aria-hidden="true" focusable="false" fill="currentColor"><path d="M504-480 320-664l56-56 240 240-240 240-56-56 184-184Z"/></svg>';
const NAV = [['Services', '/services/', 'services'], ['Case studies', '/work/', 'work'], ['Pricing', '#pricing', ''], ['Guides', '/guides/', 'guides'], ['About', '#about', '']];
// the Services menu: name, what the client gets, price, link
const SERVICES = [
  ['UX audit', 'Find the exact step where users quit', 'From $990', '/services/ux-audit/'],
  ['UX consulting', 'One problem, 90 minutes, live', '$190', '/services/ux-consulting/'],
  ['Fintech UX design', 'For sign-up, KYC, payments and dashboards', '', '/services/fintech-ux-design/'],
  ['Redesign sprint', 'Fix the step that costs you most', 'From $3,000', '/services/redesign-sprint/'],
  ['AI-built product polish', 'Make your rough version feel finished', 'From $1,500', '/services/build-and-polish/'],
  ['Sebs Growth', 'One problem found and fixed, every month', 'From $1,500 a month', '/services/#monthly'],
  ['Team coaching', 'Teach your team to find and fix UX problems', '', '/services/team-coaching/'],
];
function navFor(route) {
  const cur = route.startsWith('/services/') ? 'services' : route.startsWith('/work/') ? 'work' : route.startsWith('/guides/') ? 'guides' : '';
  const links = NAV.map(([t, h, k]) => [t, h[0] === '#' && route !== '/' ? '/' + h : h, k]);
  const aria = k => (k && k === cur) ? ' aria-current="page"' : '';
  const here = h => h === route ? ' aria-current="page"' : '';
  const row = ([t, d, p, h]) => `<li><a class="hd-sl" href="${h}"${here(h)}><span class="hd-st">${t}</span>${p ? `<span class="hd-sp">${p}</span>` : ''}<span class="hd-sd">${d}</span></a></li>`;
  const list = `<ul class="hd-sv">${SERVICES.map(row).join('')}</ul>`;
  const all = `<a class="hd-all" href="/services/"${here('/services/')}>See all services</a>`;
  const free = '<a class="hd-free" href="/start/?need=teardown"><strong>Not sure? Test us first.</strong><span>3 problems marked, free</span></a>';
  const cls = cur === 'services' ? ' is-cur' : '';
  return {
    hdnav: links.map(([t, h, k]) => k === 'services'
      ? `<div class="hd-dd" data-dd><button type="button" class="hd-ddb${cls}" aria-expanded="false" aria-controls="services-menu">${t}${CHEV}</button><div class="hd-ddp" id="services-menu">${list}<div class="hd-ddf">${free}${all}</div></div></div>`
      : `<a href="${h}"${aria(k)}>${t}</a>`).join(''),
    hdmenu: links.map(([t, h, k]) => k === 'services'
      ? `<button type="button" class="hd-mlink hd-msb${cls}" aria-expanded="false" aria-controls="services-sub"><span>${t}</span>${CHEV}</button><div class="hd-msub" id="services-sub" hidden>${list}<div class="hd-ddf">${free}${all}</div></div>`
      : `<a class="hd-mlink" href="${h}"${aria(k)}><span>${t}</span>${CHEV}</a>`).join(''),
  };
}
// Job 5: the line under the closing-box button. The two HOLD pages keep their current design and copy until 4 January (only the menu changes).
const HOLD = new Set(['/guides/kyc-verification-meaning/', '/guides/saas-onboarding-checklist/']);
const CAL = 'https://calendar.google.com/calendar/appointments/schedules/AcZssZ32INOt4NQ-jlcI16lQGxmhzbZtDGwv-fZxmy0i0vkRTPTd_fSq0ubC-Y2jnK8IqYn7hVKk2KGv';
function ctaLine(route) {
  if (route === '/guides/ux-audit-report-example/') return '';
  if (HOLD.has(route)) return `<a class="offer-link" href="${CAL}" target="_blank" rel="noopener"><span class="ol-q">Not sure yet?</span> <span class="ol-a">Book a free 20-minute call</span></a>`;
  return '<a class="offer-link" href="/guides/ux-audit-report-example/" data-sample="closing"><span class="ol-q">Not sure yet?</span> <span class="ol-a">See a sample report</span></a>';
}
const pages = (await import('./pages.mjs')).default;
const shell = read('partials/shell.html');
for (const pg of pages) {
  const bodySrc = pg.body.startsWith('<<') ? read(`pages/${pg.body.slice(2, -2)}.html`) : pg.body;
  const body = subst(subst(include(bodySrc), { ...navFor(pg.route), ctaline: ctaLine(pg.route), ownerlogin: OWNER_LINK, checklistendpoint: CK_ENDPOINT, startendpoint: ST_ENDPOINT, cookielink: GA_ON ? ' · <button type="button" class="f-link" data-cc-open>Cookie settings</button>' : '', cookienote: COOKIE_NOTE, claritynote: CLARITY_ID ? `\n  <p>${CLARITY_NOTE}</p>` : '', ...(pg.vars || {}) }), {});
  const canonical = SITE + (pg.canonical || pg.route);
  let html = subst(shell, {
    gainit: GA_ON ? `<script>${consentInit}</script>\n` : '',
    gascript: GA_ON ? ` 'sha256-${createHash('sha256').update(consentInit).digest('base64')}' https://www.googletagmanager.com` + (CLARITY_ID ? ' https://*.clarity.ms https://c.bing.com' : '') : '',
    gaimg: GA_ON ? ' https://*.google-analytics.com https://*.googletagmanager.com' + (CLARITY_ID ? ' https://*.clarity.ms https://c.bing.com' : '') : '',
    gaconnect: GA_ON ? ' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com' + (CLARITY_ID ? ' https://*.clarity.ms https://c.bing.com' : '') : '',
    cfscript: CF_ON ? ' https://static.cloudflareinsights.com' : '',
    cfconnect: CF_ON ? ' https://cloudflareinsights.com' : '',
    cfbeacon: CF_ON ? `<script type="module" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "${CF_TOKEN}"}'></script>\n` : '',
    consent: GA_ON ? subst(partial('consent'), { gaid: GA_ID, clarityid: CLARITY_ID }) : '',
    title: pg.title, description: pg.description, ogdesc: pg.ogDescription || pg.description, canonical, ogimage: SITE + (pg.og ? pg.og.src : '/assets/og.png'),
    ogtype: pg.og ? (pg.og.type || 'article') : 'website',
    ogdims: pg.og ? `<meta property="og:image:width" content="${pg.og.w}"><meta property="og:image:height" content="${pg.og.h}"><meta property="og:image:alt" content="${String(pg.og.alt).replace(/&/g, '&amp;').replace(/"/g, '&quot;')}">` : '<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Sebs UX Studio: find where users drop off, then fix it">',
    jsonld: (pg.jsonld ? `<script type="application/ld+json">${JSON.stringify(pg.jsonld)}</script>` : '') + (pg.jsonld2 ? `<script type="application/ld+json">${JSON.stringify(pg.jsonld2)}</script>` : ''),
    pageclass: HOLD.has(pg.route) ? 'hold' : pg.route === '/services/build-and-polish/' ? 'polish' : pg.pageClass || '', body, ckconnect: CK_ORIGIN ? ' ' + CK_ORIGIN : '',
  });
  if (pg.route === '/') html = html.replace('href="/styles.css"', 'href="/home.css"');
  if (pg.css) html = html.replace('<link rel="stylesheet" href="/styles.css">', m => `${m}\n<link rel="stylesheet" href="/${pg.css}.css?v=${createHash('sha1').update(read(`styles/${pg.css}.css`)).digest('hex').slice(0, 8)}">`);
  if (pg.route === '/404') html = html.replace(/<link rel="canonical" href="[^"]*">\n?/, '');
  const out = path.join(dist, pg.route === '/' ? '' : pg.route, pg.route.endsWith('.html') ? '' : 'index.html');
  const file = pg.route === '/404' ? path.join(dist, '404.html') : out;
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const founder = ['webp','jpg','jpeg','png'].find(e => fs.existsSync(src(`assets/founder.${e}`)));
  if (founder) html = html.replace(/<div class="photo-ph"[^>]*><span>[^<]*<\/span><\/div>/, `<img class="photo-ph photo-img" src="/assets/founder.${founder}" alt="Muhammad Haseeb, founder of Sebs UX Studio" width="440" height="500" loading="lazy" decoding="async">`);
  if (BASE) html = html.replace(/\b(href|src)="\/(?!\/)/g, `$1="${BASE}/`);
  fs.writeFileSync(file, html);
}
// assets + css + js
fs.cpSync(src('assets'), path.join(dist, 'assets'), { recursive: true });
if (fs.existsSync(src('llms.txt'))) fs.copyFileSync(src('llms.txt'), path.join(dist, 'llms.txt'));
if (fs.existsSync(src('downloads'))) fs.cpSync(src('downloads'), path.join(dist, 'downloads'), { recursive: true });
fs.copyFileSync(src('assets/favicon.ico'), path.join(dist, 'favicon.ico'));
const css = ['tokens', 'base', 'components', 'sections', 'work', 'proof', 'intake', 'content', 'redesign'].map(n => fs.existsSync(src(`styles/${n}.css`)) ? read(`styles/${n}.css`) : '').join('\n');
fs.writeFileSync(path.join(dist, 'styles.css'), BASE ? css.replace(/url\((['"]?)\/(?!\/)/g, `url($1${BASE}/`) : css);
const homeSections = read('styles/sections.css').split('/* ===== free audit checklist')[1];
if (!homeSections) throw new Error('Missing shared checklist and consent styles');
const homeCss = [read('styles/tokens.css'), read('styles/base.css'), read('styles/components.css'), '/* ===== free audit checklist' + homeSections, read('styles/redesign.css')].join('\n');
fs.writeFileSync(path.join(dist, 'home.css'), BASE ? homeCss.replace(/url\((['"]?)\/(?!\/)/g, `url($1${BASE}/`) : homeCss);
// styles for a single page (pg.css), loaded only there
for (const n of new Set(pages.map(p => p.css).filter(Boolean))) fs.writeFileSync(path.join(dist, `${n}.css`), BASE ? read(`styles/${n}.css`).replace(/url\((['"]?)\/(?!\/)/g, `url($1${BASE}/`) : read(`styles/${n}.css`));
// clickable prototype, a self-contained page (noindex)
fs.cpSync(src('prototypes/homekite'), path.join(dist, 'work/homekite-money-transfer-app/prototype'), { recursive: true });
fs.writeFileSync(path.join(dist, 'main.js'), read('js/main.js').replace("const BASE = '';", `const BASE = ${JSON.stringify(BASE)};`));
if (process.env.GITHUB_ACTIONS === 'true') {
  execSync('npm exec --yes --package=terser@5.44.1 -- terser dist/main.js --format comments=false --output dist/main.js', { cwd: root, stdio: 'inherit' });
}
// owner login pages (only when SUPABASE_URL and SUPABASE_ANON_KEY are set)
if (ADMIN_ON) {
  const fix = html => BASE ? html.replace(/\b(href|src)="\/(?!\/)/g, `$1="${BASE}/`) : html;
  const connect = new URL(ADMIN_URL).origin;
  const adm = path.join(dist, 'admin');
  fs.mkdirSync(path.join(adm, 'login'), { recursive: true });
  const page = f => fix(read(`admin/${f}`).replace('{{connect}}', connect));
  fs.writeFileSync(path.join(adm, 'login', 'index.html'), page('login.html'));
  fs.writeFileSync(path.join(adm, 'index.html'), page('dashboard.html'));
  fs.writeFileSync(path.join(adm, 'admin.css'), read('admin/admin.css'));
  fs.writeFileSync(path.join(adm, 'admin.js'), read('admin/admin.js').replace('__ADMIN_CONFIG__', JSON.stringify({ url: ADMIN_URL, key: ADMIN_KEY })));
}
// cache-busting: version the css/js URLs so browsers never pair a new page with an old stylesheet
import('node:crypto').then(({ createHash }) => {
  const h = f => createHash('sha1').update(fs.readFileSync(path.join(dist, f))).digest('hex').slice(0, 8);
  const v = { 'home.css': h('home.css'), 'styles.css': h('styles.css'), 'main.js': h('main.js') };
  const walk = d => fs.readdirSync(d, { withFileTypes: true }).forEach(e => {
    const f = path.join(d, e.name);
    if (e.isDirectory()) return e.name !== 'assets' && walk(f);
    if (!f.endsWith('.html')) return;
    fs.writeFileSync(f, fs.readFileSync(f, 'utf8').replace(/(home\.css|styles\.css|main\.js)"/g, (m, n) => `${n}?v=${v[n]}"`));
  });
  walk(dist);
});
if (process.env.CNAME) fs.writeFileSync(path.join(dist, 'CNAME'), new URL(SITE).host + '\n');
fs.mkdirSync(path.join(dist, '.well-known'), { recursive: true });
fs.writeFileSync(path.join(dist, '.well-known', 'security.txt'), `Contact: mailto:hello@sebsuxstudio.com\nExpires: 2027-11-01T00:00:00.000Z\nPreferred-Languages: en\nCanonical: ${SITE}/.well-known/security.txt\n`);

// Redirects. GitHub Pages cannot send a 301, so each old URL is a tiny page that redirects at once (meta refresh) and names the new URL as canonical.
const REDIRECTS = [['/services/onboarding-kyc-audit/', '/services/ux-audit/'], ['/about/', '/#about'], ['/faq/', '/#faq']];
for (const [from, to] of REDIRECTS) {
  const dir = path.join(dist, from); fs.mkdirSync(dir, { recursive: true });
  const target = BASE + to, hashed = to.includes('#'), canon = hashed ? `<link rel="canonical" href="${SITE}/"><meta name="robots" content="noindex, follow">` : `<link rel="canonical" href="${SITE}${to}">`, js = `<script>location.replace(${JSON.stringify(target)})</script>`;
  fs.writeFileSync(path.join(dir, 'index.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Redirecting…</title>${canon}<meta http-equiv="refresh" content="0; url=${target}">${js}</head><body><p>This page has moved to <a href="${target}">${to}</a>.</p></body></html>\n`);
}
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /assets/Sebs-Onboarding-KYC-UX-Audit-Checklist.pdf\n${ADMIN_ON ? 'Disallow: /admin/\n' : ''}Sitemap: ${SITE}/sitemap.xml\n`);
fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.filter(p => p.route !== '/404' && !p.canonical).map(p => `  <url><loc>${SITE}${p.route}</loc><lastmod>${(() => { let d = p.lastmod || SITE_DATE; if (BUMP_ROUTES.has(p.route) && d < BUMP_DATE) d = BUMP_DATE; if (BUMP2_ROUTES.has(p.route) && d < BUMP2_DATE) d = BUMP2_DATE; if (BUMP3_ROUTES.has(p.route) && d < BUMP3_DATE) d = BUMP3_DATE; if (BUMP4_ROUTES.has(p.route) && d < BUMP4_DATE) d = BUMP4_DATE; if (BUMP5_ROUTES.has(p.route) && d < BUMP5_DATE) d = BUMP5_DATE; if (BUMP6_ROUTES.has(p.route) && d < BUMP6_DATE) d = BUMP6_DATE; if (BUMP7_ROUTES.has(p.route) && d < BUMP7_DATE) d = BUMP7_DATE; return d; })()}</lastmod></url>`).join('\n')}\n</urlset>\n`);
console.log('built', pages.length, 'pages');

// IndexNow verifies ownership through a public text file at the site root.
if (SITE === 'https://sebsuxstudio.com' && !BASE) {
  const indexNowKey = 'd7500ab4554448cd89df419803031582';
  fs.writeFileSync(path.join(dist, `${indexNowKey}.txt`), indexNowKey);
}
