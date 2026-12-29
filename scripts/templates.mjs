import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { cases, order, filters } from './cases-data.mjs';
const root = path.resolve(import.meta.dirname, '..');
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const have = rel => fs.existsSync(path.join(root, 'src/assets/work', rel));
// Content hash in the URL, so a replaced image is not served from an old cache.
const ver = rel => createHash('sha1').update(fs.readFileSync(path.join(root, 'src/assets/work', rel))).digest('hex').slice(0, 8);
// Image slot: real <img> if the exported asset exists, otherwise a labelled placeholder (no broken requests).
export function img(rel, alt, w, h, cls = '', lazy = true, fit = 'cover') {
  if (have(rel)) return `<img class="${cls} fit-${fit}" src="/assets/work/${rel}?v=${ver(rel)}" alt="${esc(alt)}" width="${w}" height="${h}"${lazy ? ' loading="lazy"' : ''}>`;
  return `<div class="img-ph ${cls}" role="img" aria-label="${esc(alt)}" data-asset="${rel}"><span>${w}×${h} · ${rel}</span></div>`;
}
const bySlug = Object.fromEntries(cases.map(c => [c.slug, c]));
export const route = c => `/work/${c.slug}/`;

export function workBody(active) {
  const tabs = filters.map(([k, label, n]) => `<a class="tab" role="tab" data-filter="${k}" href="${k === 'all' ? '/work/' : '/work/' + k + '/'}" aria-selected="${k === active}" tabindex="${k === active ? 0 : -1}"><span>${label}</span><small>${n}</small></a>`).join('');
  const cards = order.map(s => bySlug[s]).map(c => `<li data-cat="${c.cat}"${active !== 'all' && active !== c.cat ? ' hidden' : ''}><a class="case-card" href="${route(c)}" aria-label="Read the ${esc(c.card.title.split(':')[0])} case study">
      <div class="cc-cover">${img(`${c.slug}-card.webp`, `${c.card.title} cover`, 1176, 800, 'cc-img')}<span class="cc-tag">${c.card.tag}</span></div>
      <div class="cc-meta"><h3>${esc(c.card.title)}</h3><p>${esc(c.card.text)}</p><span class="cc-link"><span>Read case study</span><span class="arr" aria-hidden="true">{{icon:arrow}}</span></span></div></a></li>`).join('\n');
  return `{{> nav}}
<main id="main">
<section class="work-head hero-green"><div class="wrap">
  <p class="t-label eyebrow-g">Work</p>
  <h1 class="work-title t-display">Work that removes <span class="hl">friction</span></h1>
  <p class="t-lg work-sub">Selected projects across fintech, e-commerce, ed-tech and public services. Each one starts with where users get stuck.</p>
</div></section>
<section class="work-list" aria-label="Projects"><div class="wrap">
  <div class="tabs filters" role="tablist" aria-label="Filter by industry">${tabs}</div>
  <h2 class="sr-only">Case studies</h2>
  <ul class="work-grid">
${cards}
  </ul>
</div></section>
{{> cta-flush}}
</main>
{{> footer}}`;
}

export function caseBody(c) {
  const i = order.indexOf(c.slug); const next = bySlug[order[(i + 1) % order.length]];
  const nextCard = `<div class="case-next"><div class="wrap"><a class="next-card" href="${route(next)}" aria-label="Next project: ${esc(next.title)}"><span class="nx-text"><span class="nx-label">NEXT PROJECT</span><span class="nx-title">${esc(next.title)}</span></span><span class="nx-arr" aria-hidden="true">{{icon:arrow}}</span></a></div></div>`;
  if (c.custom) return `{{> nav}}\n<main id="main">\n{{> ${c.custom}}}\n<div class="hk-next">${nextCard}</div>\n</main>\n{{> footer}}`;
  const [chH, chP] = c.challenge; const [apH, apP, steps] = c.approach; const [reH, metrics, note] = c.results;
  return `{{> nav}}
<main id="main">
<section class="case-hero"><div class="wrap">
  <div class="cp-crumbbar"><nav class="crumb-path" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li><a href="/work/">Work</a></li><li><a href="/work/${c.cat}/">${c.catLabel}</a></li><li><span aria-current="page">${esc(c.title)}</span></li></ol></nav></div>
  <p class="case-tag">${esc(c.tag)}</p>
  <h1 class="case-title t-display">${esc(c.title)}</h1>
  <p class="t-xl case-summary">${esc(c.summary)}</p>
  <dl class="case-facts">${c.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
  ${c.behance ? `<div class="case-actions"><a class="btn btn-secondary" href="${c.behance}" target="_blank" rel="noopener">View full visuals on Behance {{icon:ext}}<span class="sr-only"> (opens in a new tab)</span></a></div>` : ''}
</div></section>
<div class="case-cover"><div class="wrap">${img(`${c.slug}-cover.webp`, c.coverAlt, 2400, 1280, 'cover-img', false)}</div></div>
<div class="case-body"><div class="wrap">
  <section class="cs-row" aria-labelledby="ch"><div class="cs-l"><h2 class="t-label eyebrow-g" id="ch">Challenge</h2><p class="t-h2c">${esc(chH)}</p></div><div class="cs-r"><p class="t-lg">${esc(chP)}</p></div></section>
  <section class="cs-row" aria-labelledby="ap"><div class="cs-l"><h2 class="t-label eyebrow-g" id="ap">Approach</h2><p class="t-h2c">${esc(apH)}</p></div><div class="cs-r"><p class="t-lg">${esc(apP)}</p>
    <ol class="steps">${steps.map(([t, x], n) => `<li><span class="sn">0${n + 1}</span><h3>${esc(t)}</h3><p>${esc(x)}</p></li>`).join('')}</ol></div></section>
  <section class="cs-shots" aria-labelledby="ks"><h2 class="t-label eyebrow-g" id="ks">Key screens</h2>
    <div class="shots-row"><button class="shot" type="button" data-lightbox>${img(`${c.slug}-screen-1.webp`, c.screens[0], 1176, 840, 'shot-img')}</button><button class="shot" type="button" data-lightbox>${img(`${c.slug}-screen-2.webp`, c.screens[1], 1176, 840, 'shot-img')}</button></div>
    <button class="shot shot-wide" type="button" data-lightbox>${img(`${c.slug}-flow.webp`, c.screens[2], 2400, 1040, 'shot-img', true, 'contain')}</button></section>
  <section class="cs-results" aria-labelledby="rs"><h2 class="t-label eyebrow-g" id="rs">Results</h2><p class="t-h2c">${esc(reH)}</p>
    <ul class="metrics">${metrics.map(([v, l]) => `<li><strong>${esc(v)}</strong><h3>${esc(l)}</h3></li>`).join('')}</ul><p class="res-note">${esc(note)}</p></section>
</div></div>
${nextCard}
{{> cta-flush}}
</main>
{{> footer}}`;
}

export const notFoundBody = `{{> nav}}
<main id="main">
<section class="work-head"><div class="wrap">
  <p class="t-label eyebrow-g">404</p>
  <h1 class="work-title t-display">This page took a wrong <span class="hl">turn</span></h1>
  <p class="t-lg work-sub">The page you're looking for isn't here. Go back to the start, browse my work, or request a UX audit.</p>
  <div class="nf-actions"><a class="btn btn-secondary" href="/">Home</a><a class="btn btn-secondary" href="/work/">Work</a><a class="btn btn-primary" href="/start/" data-ba="404">Book a free 20-minute call</a></div>
</div></section>
</main>
{{> footer}}`;

export const startBody = `{{> nav}}
<main id="main">
<section class="start-wrap wrap" aria-labelledby="start-title">
  <div class="start-copy">
    <p class="t-label eyebrow-g">Book your audit</p>
    <h1 class="t-h1" id="start-title">Tell me what you need.</h1>
    <p class="start-time">2 minutes. I’ll reply within 24 hours with a time for your free call.</p>
    <p class="t-lg">A UX audit, a redesign, a new product or something else. Answer a few quick questions. I read every request myself and reply by email with next steps.</p>
    <ul class="start-list">
      <li>{{icon:check}}Fixed price, agreed before we start. UX audits from $990. You get a written quote within 24 hours of a free 20-minute call.</li>
      <li>{{icon:check}}Free 20-minute intro call</li>
      <li>{{icon:check}}Reply within 24 hours, from me, not a bot</li>
    </ul>
    <div class="contact-card">
      <h2>Or reach me directly</h2>
      <a href="mailto:hello@sebsuxstudio.com"><span>Email</span><strong>hello@sebsuxstudio.com</strong></a>
      <a href="https://wa.me/923372186894?text=Hi%20Haseeb%2C%20I'd%20like%20to%20talk%20about%20a%20project." target="_blank" rel="noopener"><span>WhatsApp</span><strong>+92 337 2186894</strong></a>
      <a href="https://calendar.google.com/calendar/appointments/schedules/AcZssZ32INOt4NQ-jlcI16lQGxmhzbZtDGwv-fZxmy0i0vkRTPTd_fSq0ubC-Y2jnK8IqYn7hVKk2KGv" target="_blank" rel="noopener"><span>Free 20-minute call</span><strong>Pick a time</strong></a>
      <a href="https://www.linkedin.com/in/muhammad-haseeb-ux/" target="_blank" rel="noopener"><span>LinkedIn</span><strong>Muhammad Haseeb</strong></a>
    </div>
  </div>
  <div class="form-card" id="intake-card" data-clarity-mask="true">
    <form id="intake" novalidate data-endpoint="{{startendpoint}}">
      <h2>Start your request</h2>
      <p class="req-note">Fields marked * are required.</p>
      <div class="field"><label for="f-name">Your name *</label><input id="f-name" name="name" type="text" autocomplete="name" required><p class="err" id="e-name">Please enter your name.</p></div>
      <div class="field"><label for="f-email">Work email *</label><input id="f-email" name="email" type="email" autocomplete="email" inputmode="email" required><p class="err" id="e-email">Please enter a valid email address.</p></div>
      <div class="field"><label for="f-site">Product or website *</label><input id="f-site" name="site" type="text" inputmode="url" autocomplete="url" placeholder="yourproduct.com" required><p class="err" id="e-site">Please add your product name or website.</p></div>
      <fieldset class="field"><legend>What do you need? *</legend>
        <div class="chips">
          <label><input type="radio" name="service" value="Free 3-point teardown" required><span>Free 3-point teardown</span></label>
          <label><input type="radio" name="service" value="UX audit"><span>UX audit</span></label>
          <label><input type="radio" name="service" value="Conversion redesign sprint"><span>Redesign sprint</span></label>
          <label><input type="radio" name="service" value="Product design (new product)"><span>New product design</span></label>
          <label><input type="radio" name="service" value="AI-built product polish"><span>AI product polish</span></label>
          <label><input type="radio" name="service" value="UX consulting session"><span>UX consulting session</span></label>
          <label><input type="radio" name="service" value="Monthly growth"><span>Monthly growth</span></label>
          <label><input type="radio" name="service" value="Team coaching"><span>Team coaching</span></label>
          <label><input type="radio" name="service" value="Something else"><span>Something else</span></label>
        </div><p class="err" id="e-service">Please choose one.</p></fieldset>
      <div class="field"><label for="f-msg">Tell me about it <span class="opt">(optional)</span></label><textarea id="f-msg" name="msg" rows="3" placeholder="For example: 40% of people leave at the ID upload step. Or: we need a dashboard designed from scratch."></textarea></div>
      <p class="form-err" id="intake-fail" role="alert" hidden>Couldn’t send. Email me at <a href="mailto:hello@sebsuxstudio.com">hello@sebsuxstudio.com</a> or <a href="https://calendar.google.com/calendar/appointments/schedules/AcZssZ32INOt4NQ-jlcI16lQGxmhzbZtDGwv-fZxmy0i0vkRTPTd_fSq0ubC-Y2jnK8IqYn7hVKk2KGv" target="_blank" rel="noopener">pick a call time</a>.</p>
      <button class="btn btn-primary" type="submit"><span class="ck-spin" aria-hidden="true"></span><span class="ck-bt">Send request</span></button>
      <p class="form-fine">Your details are only used to reply to you.</p>
    </form>
    <div class="form-done" role="status" aria-live="polite" tabindex="-1">
      <span class="ok">{{icon:check}}</span>
      <h2 id="done-msg"></h2>
      <a class="btn btn-secondary" href="/work/">See my work while you wait</a>
    </div>
  </div>
</section>
</main>
{{> footer}}`;


export const privacyBody = `{{> nav}}
<main id="main">
<section class="work-head"><div class="wrap">
  <p class="t-label eyebrow-g">Privacy</p>
  <h1 class="work-title t-display">Privacy, in plain words</h1>
  <p class="t-lg work-sub">Last updated 23 December 2026.</p>
</div></section>
<section class="legal"><div class="wrap"><div class="prose">
  <h2>What I collect</h2>
  <p>Only what you send me: your name, work email, product or website, the service you need and any notes. You send it through the request form or by email, WhatsApp or LinkedIn.</p>
  <h2>How I use it</h2>
  <p>To reply to you about your request. I do not sell your details. I only add you to a mailing list if you tick the optional box on the checklist form.</p>
  <h2>How the request form works</h2>
  <p>When you press Send request, your answers are sent to me through Formspree, which stores them so I can reply.</p>
  <h2>The free checklist</h2>
  <p>Your email is stored with Formspree. If you tick the optional box, I’ll email you one onboarding mistake and its fix every week. Unsubscribe anytime.</p>
  <h2 id="cookies">Cookies and tracking</h2>
  <p>{{cookienote}}</p>{{claritynote}}
  <h2>Other services</h2>
  <p>Links to WhatsApp, LinkedIn, Behance, Dribbble, Instagram and Google Calendar open on those services, which have their own privacy policies.</p>
  <h2>Your choices</h2>
  <p>Ask me at any time to see or delete the messages you have sent me. Write to <a href="mailto:hello@sebsuxstudio.com">hello@sebsuxstudio.com</a>.</p>
</div></div></section>
</main>
{{> footer}}`;
