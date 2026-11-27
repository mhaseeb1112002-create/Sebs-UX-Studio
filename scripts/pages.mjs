import faq from './faq-data.mjs';
const SITE = (process.env.SITE_URL || 'https://sebsuxstudio.com').replace(/\/$/, '');
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const faqitems = faq.map(([q, a], i) => `<div class="faq-item${i === 0 ? ' is-open' : ''}"><h3><button class="faq-q" type="button" aria-expanded="${i === 0}" aria-controls="faq-a${i}" id="faq-q${i}"><span>${esc(q)}</span><span class="faq-ic" aria-hidden="true"></span></button></h3><div class="faq-a" id="faq-a${i}" role="region" aria-labelledby="faq-q${i}"><div><p>${esc(a)}</p></div></div></div>`).join('\n      ');
const home = {
  route: '/',
  title: 'UX Audits & Redesigns for SaaS and Fintech | Sebs UX Studio',
  description: 'Find where users drop off in signup, onboarding and KYC. UX audits, redesign sprints, new product builds and AI-built product polish. Book your audit.',
  body: '<<home>>',
  vars: { home: '/', workcurrent: '', faqitems, latestguides: latestGuidesSection() },
  lastmod: '2026-11-27',
  jsonld: { '@context': 'https://schema.org', '@graph': [
    { '@type': 'ProfessionalService', name: 'Sebs UX Studio', url: SITE, logo: SITE + '/assets/favicon.svg', email: 'hello@sebsuxstudio.com', telephone: '+92 337 2186894', address: { '@type': 'PostalAddress', addressLocality: 'Lahore', addressCountry: 'PK' }, areaServed: 'Worldwide', founder: { '@type': 'Person', name: 'Muhammad Haseeb' },
      sameAs: ['https://www.linkedin.com/in/muhammad-haseeb-ux/', 'https://www.behance.net/muhammadhaseeb194', 'https://dribbble.com/m-haseeb1112002', 'https://www.instagram.com/sebs.studio_ux/'],
      makesOffer: ['Onboarding & KYC audit', 'Conversion redesign sprint', 'Team coaching & design system', 'Product build & polish'].map(n => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: n } })) },
    { '@type': 'WebSite', name: 'Sebs UX Studio', url: SITE },
    { '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ] },
};
import { cases, filters, order } from './cases-data.mjs';
import { workBody, caseBody, notFoundBody, startBody, privacyBody } from './templates.mjs';
import { pages as cpages, guidesIndex, servicesIndex, servicesIndexBody, latestGuidesSection, coverOg, guideLastmod, contentBody, guidesIndexBody, jsonld as cpJsonld } from './content-pages.mjs';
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
const caseTpl = cases.map(c => ({ route: `/work/${c.slug}/`, title: c.title_seo, description: c.desc_seo, body: caseBody(c), vars: sub, jsonld: caseSeo(c) }));
const nf = { route: '/404', title: 'Page not found | Sebs UX Studio', description: 'This page could not be found. Go home, browse the work or request a UX audit.', body: notFoundBody, vars: sub };
const start = { route: '/start/', title: 'Start a Project | Sebs UX Studio', description: 'Book your audit, a redesign or a new product design. Tell me what you need and I reply by email with next steps and pricing.', body: startBody, vars: { home: '/', workcurrent: '' } };
const privacy = { route: '/privacy/', title: 'Privacy policy | Sebs UX Studio', description: 'What Sebs UX Studio collects, why, and how to ask for your messages to be deleted.', body: privacyBody, vars: { home: '/', workcurrent: '' } };
const newest = guideLastmod();
const contentTpl = cpages.map(p => ({ route: p.route, title: p.title, description: p.description, body: contentBody(p), vars: { home: '/', workcurrent: '' }, jsonld: cpJsonld(p), ...(p.lastmod ? { lastmod: p.lastmod } : {}), ...(p.og && p.kind !== 'guide' ? { og: p.og } : {}), ...(p.kind === 'guide' ? { og: { src: coverOg(p), w: 1200, h: 630, alt: p.coverAlt }, lastmod: guideLastmod() } : {}) }));
const guidesTpl = { route: guidesIndex.route, title: guidesIndex.title, description: guidesIndex.description, body: guidesIndexBody(), vars: { home: '/', workcurrent: '' }, lastmod: newest };
const servicesTpl = { route: servicesIndex.route, title: servicesIndex.title, description: servicesIndex.description, body: servicesIndexBody(), vars: { home: '/', workcurrent: '' }, lastmod: newest };
export default [home, ...work, ...caseTpl, ...contentTpl, servicesTpl, guidesTpl, start, privacy, nf];
