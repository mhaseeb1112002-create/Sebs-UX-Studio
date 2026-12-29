import fs from 'node:fs';
import faq from './faq-data.mjs';
const SITE = (process.env.SITE_URL || 'https://sebsuxstudio.com').replace(/\/$/, '');
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const faqitems = faq.map(([q, a], i) => `<div class="faq-item${i === 0 ? ' is-open' : ''}"><h3><button class="faq-q" type="button" aria-expanded="${i === 0}" aria-controls="faq-a${i}" id="faq-q${i}"><span>${esc(q)}</span><span class="faq-ic" aria-hidden="true"></span></button></h3><div class="faq-a" id="faq-a${i}" role="region" aria-labelledby="faq-q${i}"><div><p>${esc(a)}</p></div></div></div>`).join('\n      ');
const HOME_GRAPH = [{"@type": "ProfessionalService", "@id": "__SITE__/#organization", "name": "Sebs UX Studio", "url": "__SITE__", "description": "UX audit agency for SaaS, fintech and AI-built products: UX audits, redesign sprints and AI-built product polish.", "founder": {"@id": "__SITE__/#person"}, "areaServed": "Worldwide", "priceRange": "$990–$8,000", "sameAs": ["https://www.linkedin.com/in/muhammad-haseeb-ux/", "https://www.behance.net/muhammadhaseeb194", "https://dribbble.com/m-haseeb1112002", "https://www.instagram.com/sebs.studio_ux/", "https://www.linkedin.com/company/sebsstudioux/"], "logo": "__SITE__/assets/logo-wordmark-ink.svg", "image": "__SITE__/assets/logo-wordmark-ink.svg", "email": "hello@sebsuxstudio.com", "telephone": "+92 337 2186894", "address": {"@type": "PostalAddress", "addressLocality": "Lahore", "addressCountry": "PK"}}, {"@type": "WebSite", "name": "Sebs UX Studio", "url": "__SITE__"}, {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "What is a UX audit?", "acceptedAnswer": {"@type": "Answer", "text": "A structured review of your product that finds where people struggle or quit, explains why, and ranks the fixes by impact. It tells you what to fix first, before you spend on a redesign."}}, {"@type": "Question", "name": "How much does a UX audit cost?", "acceptedAnswer": {"@type": "Answer", "text": "$990–$2,500, depending on how many flows we review. You get a fixed quote within 24 hours of a free 20-minute call."}}, {"@type": "Question", "name": "How long does it take?", "acceptedAnswer": {"@type": "Answer", "text": "5 days: a short call on day 1, the audit on days 2–5, then a 30-minute walkthrough with your team."}}, {"@type": "Question", "name": "Do you audit KYC and identity verification flows?", "acceptedAnswer": {"@type": "Answer", "text": "Yes. We never ask you to remove a required check. We make the steps around it clear, so more people get through."}}, {"@type": "Question", "name": "Do you sign an NDA?", "acceptedAnswer": {"@type": "Answer", "text": "Yes. Send yours before we start, or we can share a simple one."}}, {"@type": "Question", "name": "What if we don’t have analytics?", "acceptedAnswer": {"@type": "Answer", "text": "That’s fine. We tell you up front and find the quit point with user tests instead."}}]}, {"@type": "Person", "@id": "__SITE__/#person", "name": "Muhammad Haseeb", "jobTitle": "UX designer", "worksFor": {"@id": "__SITE__/#organization"}, "url": "__SITE__/about/", "sameAs": ["https://www.muhammadhaseebux.com/", "https://www.linkedin.com/in/muhammad-haseeb-ux/"], "knowsAbout": ["UX audit", "fintech UX", "KYC onboarding", "SaaS onboarding"]}];
const home = {
  route: '/',
  title: 'UX Audit Agency for SaaS & Fintech | Sebs UX Studio',
  description: 'A UX audit agency for SaaS, fintech and AI-built products. Find the step where new users quit, why, and what to fix first. Free 20-minute call.',
  ogDescription: 'Every sign-up has a quit point. Our UX audit finds yours: where new users give up, why, and what to fix first.',
  body: '<<home>>',
  pageClass: 'cx',
  vars: { home: '/', workcurrent: '' },
  lastmod: '2026-11-27',
  jsonld: { '@context': 'https://schema.org', '@graph': JSON.parse(JSON.stringify(HOME_GRAPH).replace(/__SITE__/g, SITE)) },
};
import { cases, filters, order } from './cases-data.mjs';
import { workBody, caseBody, notFoundBody, startBody, privacyBody } from './templates.mjs';
import { pages as cpages, guidesIndex, latestGuidesSection, coverOg, guideLastmod, hubLastmod, contentBody, guidesIndexBody, jsonld as cpJsonld, faqJsonld } from './content-pages.mjs';
import { consultingFaq } from './consulting-data.mjs';
import { fintechFaq } from './fintech-data.mjs';
const sub = { home: '/', workcurrent: 'aria-current="page"' };
const work = [];
for (const [k, label] of filters) {
  const all = k === 'all';
  work.push({ route: all ? '/work/' : `/work/${k}/`, title: all ? 'UX Case Studies: Redesigns & Design Systems | Sebs UX Studio' : `${label} UX Case Studies | Sebs UX Studio`,
    description: all ? 'Selected UX case studies in fintech, e-commerce, ed-tech and gov-tech: redesigned flows and a design system, each starting with where users got stuck.' : `UX case studies for ${label.toLowerCase()} products: research, redesigned flows and outcomes.`,
    body: workBody(k), vars: sub, ...(all ? {} : { canonical: '/work/' }) });
}
const caseSeo = c => [{ '@context': 'https://schema.org', '@type': 'Article', headline: c.title, description: c.desc_seo, image: `${SITE}/assets/work/${c.slug}-cover.webp`, author: { '@type': 'Person', name: 'Muhammad Haseeb' } },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['Home', '/'], ['Work', '/work/'], [c.catLabel, `/work/${c.cat}/`], [c.title, `/work/${c.slug}/`]].map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: SITE + u })) }];
const caseTpl = cases.map(c => ({ route: `/work/${c.slug}/`, title: c.title_seo, description: c.desc_seo, body: caseBody(c), vars: sub, jsonld: caseSeo(c), ...(c.og ? { og: c.og } : {}), ...(c.css ? { css: c.css } : {}), ...(c.lastmod ? { lastmod: c.lastmod } : {}) }));
const nf = { route: '/404', title: 'Page not found | Sebs UX Studio', description: 'This page could not be found. Go home, browse the work or request a UX audit.', body: notFoundBody, vars: sub };
const start = { route: '/start/', title: 'Start a Project | Sebs UX Studio', description: 'Book your audit, a redesign or a new product design. Tell me what you need and I reply by email with next steps and pricing.', body: startBody, vars: { home: '/', workcurrent: '' } };
const privacy = { route: '/privacy/', title: 'Privacy policy | Sebs UX Studio', description: 'What Sebs UX Studio collects, why, and how to ask for your messages to be deleted.', body: privacyBody, vars: { home: '/', workcurrent: '' } };
const newest = hubLastmod();
const contentTpl = cpages.map(p => ({ route: p.route, title: p.title, description: p.description, body: contentBody(p), ...(p.pageClass ? { pageClass: p.pageClass } : {}), vars: { home: '/', workcurrent: '' }, jsonld: cpJsonld(p), ...(faqJsonld(p) ? { jsonld2: faqJsonld(p) } : {}), ...(p.lastmod ? { lastmod: p.lastmod } : {}), ...(p.og && p.kind !== 'guide' ? { og: p.og } : {}), ...(p.kind === 'guide' ? { og: { src: coverOg(p), w: 1200, h: 630, alt: p.coverAlt }, lastmod: p.updated || p.dateModified || guideLastmod() } : {}) }));
const guidesTpl = { route: guidesIndex.route, title: guidesIndex.title, description: guidesIndex.description, body: guidesIndexBody(), vars: { home: '/', workcurrent: '' }, lastmod: newest };
const servicesTpl = {
  route: '/services/', title: 'UX Design & Consulting Services for Startups | Sebs UX Studio',
  description: 'UI/UX design and consulting services for SaaS and fintech startups: UX audits, redesign sprints, AI-built product polish and team coaching. Free call.',
  body: '<<services>>', pageClass: 'cx', vars: { home: '/', workcurrent: '' }, lastmod: '2026-11-27',
  jsonld: { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['Home', '/'], ['Services', '/services/']].map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: SITE + u })) },
};
const fintechUrl = SITE + '/services/fintech-ux-design/';
const fintechTpl = {
  route: '/services/fintech-ux-design/', title: 'Fintech UX Design Agency for Apps & Payments | Sebs UX Studio',
  description: 'Fintech UX design for sign-up, KYC, payments and dashboards. We find the step where customers quit and design the fix. Audits from $990. Free 3-point teardown.',
  body: '<<fintech>>', pageClass: 'cx', css: 'fintech', vars: { home: '/', workcurrent: '', fintechcal: 'https://calendar.google.com/calendar/appointments/schedules/AcZssZ32INOt4NQ-jlcI16lQGxmhzbZtDGwv-fZxmy0i0vkRTPTd_fSq0ubC-Y2jnK8IqYn7hVKk2KGv',
    fintechfaq: fintechFaq.map(([q, a]) => `<details><summary>${q}<span class="cx-plus" aria-hidden="true">+</span></summary><p>${a}</p></details>`).join('\n') }, lastmod: '2026-12-29',
  jsonld: [
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['Home', '/'], ['Services', '/services/'], ['Fintech UX design', '/services/fintech-ux-design/']].map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: SITE + u })) },
    { '@context': 'https://schema.org', '@type': 'Service', name: 'Fintech UX design', serviceType: 'Fintech UX design', url: fintechUrl, areaServed: 'Worldwide', description: 'UX audits, redesign sprints and monthly UX work for fintech sign-up, KYC, payments and dashboards.', provider: { '@id': SITE + '/#organization' } },
  ],
  jsonld2: { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: fintechFaq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
};
const consultingUrl = SITE + '/services/ux-consulting/';
const consultingTpl = {
  route: '/services/ux-consulting/', title: 'UX Consulting Services: 90-Minute Live Session | Sebs UX Studio',
  description: 'UX consulting on your own product. Bring one problem to a 90-minute live session and leave with three fixes. $190, taken off a UX audit within 30 days.',
  body: '<<consulting>>', pageClass: 'cx', css: 'consulting', lastmod: '2026-12-29',
  vars: { home: '/', workcurrent: '', consultingfaq: consultingFaq.map(([q, a]) => `<details><summary>${q}<span class="cx-plus" aria-hidden="true">+</span></summary><p>${a}</p></details>`).join('\n') },
  jsonld: [
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['Home', '/'], ['Services', '/services/'], ['UX consulting', '/services/ux-consulting/']].map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: SITE + u })) },
    { '@context': 'https://schema.org', '@type': 'Service', name: 'UX consulting session', serviceType: 'UX consulting', url: consultingUrl, areaServed: 'Worldwide', description: 'A 90-minute live UX consulting session on your own product, with a one-page summary of the three most important fixes.', provider: { '@id': SITE + '/#organization' }, offers: { '@type': 'Offer', price: '190', priceCurrency: 'USD', url: consultingUrl } },
  ],
  jsonld2: { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: consultingFaq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
};
const sampleTpl = {
  route: '/guides/ux-audit-report-example/', title: 'UX Audit Report Example: Free 10-Page Sample PDF | Sebs UX Studio',
  description: 'UX audit report example: a free 10-page sample PDF with a drop-off map, annotated screens and a prioritized fix list. Use it as a UX audit template.',
  body: '<<ux-audit-report-example>>', pageClass: 'cx', vars: { home: '/', workcurrent: '' }, lastmod: '2026-12-16',
  og: { src: '/assets/guides/covers/ux-audit-report-example-og.jpg', w: 1200, h: 630, alt: 'Cover of the sample UX audit report for Ovalto, a fictional B2B payments product', type: 'article' },
  jsonld: JSON.parse(fs.readFileSync(new URL('./ux-sample.jsonld', import.meta.url), 'utf8')),
};
export default [home, ...work, ...caseTpl, ...contentTpl, servicesTpl, fintechTpl, consultingTpl, sampleTpl, guidesTpl, start, privacy, nf];
