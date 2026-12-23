// Service pages and guides. Voice: first person, plain words, specific. Only claims already on the site, or general UX practice.
const SITE = (process.env.SITE_URL || 'https://sebsuxstudio.com').replace(/\/$/, '');
const FAQ = {
  priceAudit: ['How does pricing work?', 'Fixed fee: $990–$2,500, depending on how many flows. You get an exact quote within 24 hours of our call.'],
  priceSprint: ['How does pricing work?', 'Fixed fee: $3,000–$8,000, depending on scope. Exact quote within 24 hours of our call.'],
  priceBuild: ['How does pricing work?', 'Polish is $1,500–$4,000 (1–2 weeks). New products are priced after a short call.'],
  access: ['What access do you need?', 'Usually a walkthrough of your product or staging access, plus analytics if you have them. Nothing more until the audit starts.'],
  audit: ['What do I get from an audit?', 'A flow-by-flow UX review, a drop-off map, a prioritized fix list and a 30-minute walkthrough call. It takes about 5 days and costs $990–$2,500.'],
  design: ['Do you design the product too?', 'Yes. I design products end to end, from the first flow to the final UI, and I can build them in code too. I also fix existing ones. If you have developers, they get specs and components they can build right away. For AI-built products (Lovable, Cursor, v0), I clean up the UX and UI of what already exists.'],
  who: ['Who do you work with?', 'Seed to Series A B2B SaaS and fintech teams, especially those without an in-house designer.'],
  nda: ['Do you sign an NDA?', 'Yes. Send yours over before we start, or I can share a simple one.'],
  checks: ['Will you ask us to remove verification checks?', 'No. I work inside your compliance rules. Some steps have to stay, and I do not suggest dropping them. I make those steps clearer: what is asked, why, and what to do when something fails. Ask your compliance team which steps are fixed before we start, and I will mark them in the audit.'],
  sdk: ['What if our verification runs on a vendor SDK or a hosted page?', 'I review what you control: the screens before and after the vendor step, the wording, the error, waiting and rejection states, and the way back into the flow. If a screen belongs to the vendor and cannot be changed, I mark it and list what to ask the vendor to change. If you cannot see what happens inside that step, I tell you which events to track so you can.'],
  scope: ['How long does it take, and what does it cost?', 'It depends on what your team needs. A single workshop is short. A team assessment or a design system takes longer. I scope it after a short intro call, so you know the time and the price before we begin. Contact me for pricing.'],
  ai: ['How do you use AI in your process?', 'AI tools speed up research synthesis and first drafts. Every finding, decision and design is reviewed and owned by me.'],
};
const wk = f => `/assets/work/${f}`, gd = f => `/assets/guides/${f}`;

export const pages = [
  {
    route: '/services/ux-audit/', kind: 'service', custom: 'ux-audit', crumb: ['Services', '/services/'], name: 'UX audit',
    title: 'UX Audit Services for Fintech and SaaS | Sebs UX Studio',
    description: 'UX audit services for fintech and SaaS: a 5-day review of where users quit, why, and what to fix first. From $990. Book a free call.',
    eyebrow: 'UX audit services', lastmod: '2026-11-27', pageClass: 'cx',
    og: { src: '/assets/guides/covers/what-is-a-ux-audit-og.jpg', w: 1200, h: 630, alt: 'Illustration: a web page with three numbered issues and a magnifying glass.', type: 'website' },
    blocks: [],
  },
  /* ---------------------------------------------------------------- services */
  {
    route: '/services/redesign-sprint/', kind: 'service', crumb: ['Services', '/services/'], name: 'Conversion redesign sprint',
    title: 'Onboarding Redesign Sprint for Fintech | Sebs UX Studio',
    description: 'I redesign the signup or KYC step that loses the most users, then give your developers specs and components they can build right away. 2–3 weeks.',
    eyebrow: 'Conversion redesign sprint',
    h1: 'Redesign the step that <span class="hl">loses the most users</span>',
    lede: 'Once you know where users leave, I redesign that flow and hand your developers specs and components they can build right away. A sprint takes 2 to 3 weeks.',
    priceline: '$3,000–$8,000 · 2–3 weeks',
    secondary: ['See a concept project', '/work/kyc-id-upload-redesign/'],
    heroImg: [wk('kyc-id-upload-redesign-screen-2.webp'), 1176, 840, 'A redesigned guided ID scan screen and selfie screen'],
    blocks: [
      { type: 'cards', title: 'What you get', items: [
        ['Wireframes to high-fidelity UI', 'From the first sketch of the flow to finished screens in your brand.'],
        ['Clickable prototype', 'Something your team and your users can try before anyone writes code.'],
        ['Developer handoff', 'Specs and components your developers can build right away.'],
      ] },
      { type: 'figure', src: wk('kyc-id-upload-redesign-cover.webp'), w: 2400, h: 1280, alt: 'Before and after screens of an ID upload flow: a weak upload screen, then redesigned scan, selfie and verified screens', caption: 'Example: an ID upload step before and after a redesign (concept project).' },
      { type: 'steps', title: 'How a sprint works', items: [
        ['Redesign', 'I design and prototype the fixes, reviewing with you each week.'],
        ['Handoff', 'Specs and components your developers can build right away, in the final week.'],
      ] },
      { type: 'prose', title: 'Start with the audit', html: '<p>Most clients start with the audit, then move to a sprint. The audit shows which flow loses the most users, so the sprint goes where it counts.</p>' },
      { type: 'faq', items: [FAQ.priceSprint, FAQ.design, FAQ.checks, FAQ.access] },
    ],
    related: [['UX audit', '/services/ux-audit/'], ['AI-built product polish', '/services/build-and-polish/'], ['ID upload UX checklist', '/guides/id-upload-ux-checklist/']],
  },
  {
    route: '/services/build-and-polish/', kind: 'service', crumb: ['Services', '/services/'], name: 'AI-built product polish',
    title: 'AI-Built Product Polish | Sebs UX Studio',
    description: 'A new product, or one built with Lovable, Cursor or v0? I design and code it, or polish it into a clean, consistent product users trust.',
    eyebrow: 'AI-built product polish',
    priceline: '$1,500–$4,000 · 1–2 weeks',
    h1: 'AI-built product <span class="hl">polish</span>',
    lede: 'A new product, or one built with Lovable, Cursor or v0? I design and code it, or turn it into a clean, consistent product users trust.',
    secondary: ['Talk about your product', '/start/'],
    heroImg: [gd('new-product-screens.webp'), 1176, 840, 'A fintech dashboard screen and an ID scan screen designed as one consistent product'],
    blocks: [
      { type: 'cards', title: 'Two ways to work together', items: [
        ['Design and code a new product', 'I design the product end to end, from the first flow to the final UI, and I build it in code. If you have developers, I hand over specs and components they can build right away.'],
        ['Polish an AI-built product', 'I clean up the UX and UI of what already exists, so it looks and works like one product.'],
      ] },
      { type: 'list', title: 'What I build', items: ['An MVP, from the first idea to a working first version', 'Front-end and back-end', 'DevOps and delivery: hosting and deployment'] },
      { type: 'table', title: 'Signs an AI-built product needs polish', head: ['What you see', 'Usability principle'], rows: [
        ['Screens are styled differently from each other', 'Consistency and standards'],
        ['Buttons and actions give no visible feedback', 'Visibility of system status'],
        ['Error and empty states are missing', 'Help users recognize, diagnose and recover from errors'],
        ['New users ask how to do basic things', 'Help and documentation'],
      ], note: 'These are standard usability principles. I check every screen against them.' },
      { type: 'prose', title: 'Why AI-built products feel off', html: '<p>AI tools usually generate each screen on its own, without a shared design system. So buttons, spacing and wording change from screen to screen, and the small states that make a product feel finished are missing.</p><p>Polishing fixes the system as well as the screen. Once the components and styles are consistent, new screens come out consistent too.</p>' },
      { type: 'figure', src: gd('ai-built-polish-before-after.webp'), w: 2400, h: 1100, alt: 'An AI-built dashboard with mismatched fonts, corners and buttons, next to the same dashboard made consistent and clear', caption: 'Example screens: a dashboard before and after polish.' },
      { type: 'list', title: 'What you get in a polish', items: ['UX cleanup of key flows', 'Consistent UI and components', 'A lightweight design system'] },
      { type: 'prose', title: 'How long it takes', html: '<p>A polish takes about 1 to 2 weeks. A new product depends on scope, so I price it after a short intro call.</p>' },
      { type: 'faq', items: [FAQ.design, FAQ.priceBuild, FAQ.ai, FAQ.nda] },
    ],
    related: [['UX audit', '/services/ux-audit/'], ['Conversion redesign sprint', '/services/redesign-sprint/'], ['Meemi Art: pattern store & design system', '/work/meemi-art-design-system/']],
  },
  {
    route: '/services/team-coaching/', kind: 'service', crumb: ['Services', '/services/'], name: 'Team coaching & design system',
    title: 'Team UX Coaching & Design System | Sebs UX Studio',
    description: 'Workshops on your own product, a review of how your team handles UX, and a light design system. For product teams that have no design team yet.',
    eyebrow: 'Team coaching & design system',
    h1: 'Teach your team to <span class="hl">find and fix UX problems</span>',
    lede: 'Hands-on workshops on your own product, a review of how your team handles UX today, and a light design system your developers can keep using. For product teams that do not have a design team yet.',
    secondary: ['Talk about your team', '/start/'],
    heroImg: [gd('team-coaching-board.webp'), 1176, 840, 'A design system board with colours, type, buttons and a team review checklist'],
    blocks: [
      { type: 'cards', title: 'What I offer', items: [
        ['Workshops on your own product', 'Hands-on sessions, built around your screens and your numbers. For example: reading a funnel, reviewing a flow, and writing clear error messages.'],
        ['A review of how your team works', 'I look at how your team finds UX problems, tests ideas, hands work to developers and checks the result. You get a short list of what to change first.'],
        ['A light design system', 'A small set of components, colours and type rules, so screens look and behave the same, and developers stop rebuilding the same button.'],
      ] },
      { type: 'prose', title: 'When this fits', html: '<p>You have developers and a product manager, but UX decisions get made on the side. Or you shipped a product built with AI tools and every screen looks different. Or you ran an audit and want your team to keep the gains.</p><p>It also suits teams that want an expert to check their way of working before they hire a designer.</p>' },
      { type: 'steps', title: 'How it works', items: [
        ['Intro call', 'We talk about your product, your team and what is not working.'],
        ['Plan', 'We agree what you will receive, who takes part and what to prepare.'],
        ['Deliver', 'I run the sessions or the review. You get a short written summary of what we found and what to do next.'],
      ] },
      { type: 'prose', title: 'Start with the audit if you can', html: '<p>If your problem is one flow, such as signup or ID verification, the <a href="/services/ux-audit/">onboarding and KYC audit</a> is the faster first step. Coaching suits the wider question of how your team works.</p>' },
      { type: 'faq', items: [FAQ.scope, FAQ.access, FAQ.nda] },
    ],
    related: [['UX audit', '/services/ux-audit/'], ['AI-built product polish', '/services/build-and-polish/'], ['ID upload UX checklist', '/guides/id-upload-ux-checklist/']],
  },
  /* ------------------------------------------------------------------ guides */
  {
    route: '/guides/kyc-drop-off-ux/', kind: 'guide', slug: 'kyc-drop-off-ux', topic: 'kyc', topicLabel: 'KYC & identity', coverAlt: 'Illustration: an ID card marked with a red cross and an arrow pointing away.',
    takeaways: [
      'There is no single normal rate. Signicat found that 60% of European consumers abandoned an online financial application in the last year (2026). That covers the whole application, not only the ID check.',
      'Ten UX causes explain most of the why, from vague errors to unexplained AI rejections, each with a fix.',
      'To find your worst step, map the steps, count who reaches each one, and watch about five people go through it.',
    ], crumb: ['Guides', '/guides/'], name: 'Why users drop off at ID verification',
    title: 'KYC Drop-Off and ID Verification Abandonment: Rates and Fixes',
    description: 'Published identity verification abandonment rates, ten causes with a fix for each, and a simple way to measure how many users your ID check loses.',
    cardDesc: 'Ten UX causes of KYC drop-off, from vague errors to unexplained AI rejections, with a fix for each and a way to find your own worst step.', cardRead: 7, hubDate: '2026-12-02', endCard: 'teardown',
    dek: 'KYC drop-off is when people start identity verification but leave before they finish. Common causes are unclear requirements, ID photos that keep failing, and rejections with no reason. Below are the published abandonment rates, ten causes with a fix for each, and a way to measure your own.',
    eyebrow: 'Guide · KYC',
    h1: 'Why users abandon <span class="hl">identity verification</span>, and how to fix it',
    updated: '2026-12-23',
    dateModified: '2026-12-23',
    published: '2026-11-01',
    faqSeparate: true,
    faq: [
      ['How do we reduce KYC drop-off?', 'Start by finding the step where users leave, then fix that one first. Most drop-off comes from unclear requirements, failed ID photos with no retry guidance, and dead ends with no second route. Tell users what each step needs before the camera opens, explain why each document is requested, and always offer a second option when a check fails.'],
      ['What is a normal KYC abandonment rate?', 'There isn\'t one agreed rate. Signicat\'s 60% (Europe, 2026) covers the whole financial application, not only the ID check. Track your own quit rate at each step, and compare it with last month.'],
      ['Does removing the ID check reduce drop-off?', 'Not if the check is required. Keep the check, and change how users reach it: explain what they need before they start, show their progress, and offer a second route if the check fails.'],
      ['How do businesses measure drop-off caused by identity verification?', 'Count how many people start the check, submit it and get approved. People who start but don\'t submit have quit. People who submit and are rejected have failed. Keep the two numbers separate, because the fixes are different.'],
    ],
    blocks: [
      { type: 'prose', html: '<p>Published rates tell you the problem is common. They don\'t tell you which of your screens causes it. A <a href="/services/ux-audit/">UX audit for KYC onboarding</a> does.</p>' },
      { type: 'short', title: 'Short answer', text: 'To reduce KYC drop-off, find the step where users leave, then fix that step first. Most drop-off comes from unclear requirements, failed ID photos with no retry guidance, and dead ends with no second route. Tell users what each step needs before the camera opens, and always offer a second option when a check fails.' },
      { type: 'prose', html: '<p>New to the term? Read <a href="/guides/kyc-verification-meaning/">what KYC verification means</a>.</p>' },
      { type: 'prose', title: 'Where people leave', html: `<p>A few steps lose most people: taking the ID photo, the selfie or liveness check, and waiting for the result. Your own funnel shows which step is yours. The <a href="/guides/drop-off-method/">Drop-off Method</a> shows how to find it. See <a href="/guides/how-long-does-kyc-verification-take/">how long KYC verification takes at 10 apps</a>.</p><p>Analytics tells you where. It does not tell you why. The causes below explain most of the why, and each one maps to a usability principle.</p>` },
      { type: 'prose', title: 'Identity verification abandonment rates: what the published figures show', html: `<p>Published figures vary because they measure different things. Some count people who quit. Others count people who pass or fail the check.</p><ul><li><b>Whole application, Europe:</b> 60% of consumers abandoned an online financial application in the last year (<a href="https://financialit.net/news/artificial-intelligence/financial-providers-are-ready-agentic-ai-onboarding-consumers-arent" target="_blank" rel="noopener">Signicat, 2026</a>).</li><li><b>Digital bank account opening:</b> 3.36 applications are abandoned for every 1 completed, or about 77%. This comes from nearly 150 banks and credit unions (<a href="https://www.crnrstone.com/gritty-insights/research/2026-digital-banking-performance-metrics" target="_blank" rel="noopener">Cornerstone Advisors, 2026</a>, commissioned by Alkami).</li><li><b>Passing the check, US tax service:</b> the authentication rate was about 70% with a newer online identity check, compared with about 40% on the old system. This is a success rate, not a count of people who quit (<a href="https://www.gao.gov/assets/gao-25-107273.pdf" target="_blank" rel="noopener">GAO, 2025</a>, quoting 2022 testimony).</li><li><b>One European bank project:</b> drop-off fell from 48% to 30% after UX changes (<a href="https://www.flatstudio.co/blog/fintech-onboarding-ux-kyc-drop-off" target="_blank" rel="noopener">Flatstudio, 2026</a>).</li></ul><p>We found no public benchmark, with a stated method, for mobile ID checks in lending. If someone quotes you one, ask what was counted and how many people were in the sample.</p>` },
      { type: 'table', title: 'What the research says', head: ['Finding', 'Figure', 'Source'], rows: [
        ['Consumers who abandoned a financial application during onboarding (Europe)', '60% in 2026, down from 68% in 2022', '<a href="https://financialit.net/news/artificial-intelligence/financial-providers-are-ready-agentic-ai-onboarding-consumers-arent" target="_blank" rel="noopener">Signicat, The Battle to Onboard 2026 (via Financial IT)</a>'],
        ['A top reason for quitting', '"Too much personal information is required"', '<a href="https://www.signicat.com/the-battle-to-onboard-2022/abandonment-to-financial-service-onboarding-over-the-years" target="_blank" rel="noopener">Signicat, 2022</a>'],
        ['Digital bank account applications abandoned for every 1 completed', '3.36', '<a href="https://www.crnrstone.com/gritty-insights/research/2026-digital-banking-performance-metrics" target="_blank" rel="noopener">Cornerstone Advisors, 2026 (commissioned by Alkami)</a>'],
        ['Step completion, active vs passive liveness', '63% vs 99.9%', '<a href="https://www.innovatrics.com/news/passive-liveness-check-compared-to-active-check/" target="_blank" rel="noopener">Innovatrics, one customer\'s deployment, 2021</a>'],
        ['Drop-off after the flow moved into the bank\'s own interface', '48% → 30%', '<a href="https://www.flatstudio.co/blog/fintech-onboarding-ux-kyc-drop-off" target="_blank" rel="noopener">Flatstudio, one European banking project, 2026</a>'],
      ], note: 'Each figure links to its source. Years and samples differ, so treat them as directional.' },
      { type: 'figure', src: gd('kyc-drop-off-pains.webp'), w: 2400, h: 1100, alt: 'Five identity verification screens: a vague error, a camera that cannot read the ID, too many liveness tasks, no sign of progress and a rejection with no reason', caption: 'Five screens that cost you users.' },
      { type: 'table', title: 'What causes high abandonment, and how to fix it', head: ['Cause', 'What the user sees', 'Fix'], rows: [
        ['Vague errors', '"Upload failed"', 'Say what went wrong and what to do'],
        ['Unreadable ID photo', 'The same retake again and again', 'Show a frame, live hints and a file upload'],
        ['Too many selfie tasks', 'Blink, turn, read aloud', 'Ask for the fewest actions your risk rules allow'],
        ['No progress', 'A spinner with no end', 'Show the steps left and the expected wait'],
        ['Rejection with no reason', '"Not approved"', 'Give the reason, keep progress, offer a person'],
        ['Permission with no reason', 'A camera request out of nowhere', 'Explain why at that moment'],
        ['Sudden redirect', 'A page that looks like another company', 'Keep the look, or warn before the move'],
        ['Reversed approval', '"Approved", then not', 'Say "pending" until it\'s final'],
        ['Too many questions', 'Fields with no clear purpose', 'Remove them, or say why you ask'],
        ['Poor accessibility', 'A check some people can\'t do', 'Offer another route'],
      ] },
      { type: 'cause', n: 1, title: 'Vague errors', text: 'The screen says "Invalid." or "Upload failed." The user cannot tell what to change, so they try the same thing again, or give up.', fix: 'Say what went wrong and how to fix it: "The photo is blurry. Hold your phone steady and try again."', nng: 'Help users recognize, diagnose and recover from errors: use plain language, name the specific problem, do not blame the user and keep what they typed.' },
      { type: 'cause', n: 2, title: 'The camera cannot read the ID', text: 'There is no frame to line the card up with, the light is bad, or the document is an unusual type. The user retakes the photo again and again.', fix: 'Show a framing guide, give live hints about light and glare, capture automatically when the card is in focus, and let people upload a file as a backup.', nng: 'Error prevention and visibility of system status: a guide and live hints stop the bad photo before it happens, instead of reporting it afterwards.' },
      { type: 'cause', n: 3, title: 'Too many liveness tasks', text: '"Blink. Turn your head. Read this phrase." Every action is another place to fail, and some people cannot do them easily. In one vendor\'s production deployment, step completion was about 63% with active liveness tasks and 99.9% with passive liveness (<a href="https://www.innovatrics.com/news/passive-liveness-check-compared-to-active-check/" target="_blank" rel="noopener">Innovatrics, one deployment</a>, so directional).', fix: 'Ask for the fewest actions your risk model allows. Explain each one in a line before the camera starts, and offer another way for people who cannot do it.', nng: 'User control and flexibility : ask for as little as you need, and always leave people another route.' },
      { type: 'cause', n: 4, title: 'No sign of progress', text: 'The user cannot tell how many steps are left, or whether the check is still running. A spinner with no end looks like a crash.', fix: 'Show a step count and an estimated wait. If the result takes a while, say how they will hear back, and let them leave and return.', nng: 'Visibility of system status. About 0.1 seconds feels instant, 1 second keeps the user\'s flow, and around 10 seconds is the limit of attention. A looping animation is enough for short waits, percent-done is better from about 10 seconds, and a status tracker suits waits of minutes or hours.' },
      { type: 'cause', n: 5, title: 'A rejection with no reason', text: '"Not approved." and a Try again button. The user does not know what to change, so they leave or write to support.', fix: 'Give a plain reason where you can, say what to change, keep their progress on retry and offer a way to reach a person. The guide on explaining AI rejections goes deeper.', nng: 'Help users recover from errors, and give them control: a reason, a way to fix it and a way out.' },
      { type: 'cards', title: 'Five more causes from the research', items: [
        ['Camera or location prompts with no reason', `Explain why you need access, at the moment you need it. People are more likely to grant a permission when they are told why, even when the reason is simple.`],
        ['A redirect to a third-party page', 'When the look changes, people think something broke and close the page. In <a href="https://www.flatstudio.co/blog/fintech-onboarding-ux-kyc-drop-off" target="_blank" rel="noopener">one European bank</a>, drop-off fell from 48% to 30% after the flow moved into the bank\'s own interface (one project, not a controlled study). Keep the look and wording consistent.'],
        ['Approvals that are later reversed', 'A success message that is reversed later looks like a malfunction and forces people to start again. Show success only when the result is final, and say "pending" until then.'],
        ['Asking for too much', 'In <a href="https://www.signicat.com/the-battle-to-onboard-2022/abandonment-to-financial-service-onboarding-over-the-years" target="_blank" rel="noopener">Signicat\'s 2022 research</a>, "too much personal information is required" was one of the top reasons people gave for quitting. Ask only for what you need, and say why.'],
        ['Gaps in accessibility', 'Face checks reject people with disabilities more often, and a passport fallback fails people whose hands shake. Test with these users and offer another route.'],
      ] },
      { type: 'prose', title: 'How to measure drop-off caused by identity verification', html: `<p>Count three groups separately, because each needs a different fix:</p><ol><li><strong>Quit:</strong> they started the check but never submitted it. Look at the screens first.</li><li><strong>Failed:</strong> they submitted it and were rejected. This can be photo quality, the rules or fraud.</li><li><strong>Waiting:</strong> they submitted it and have no result yet. Look at speed and messages.</li></ol><p>Quit rate = people who started but didn't submit ÷ people who started.</p><p>Example with made-up numbers: 1,000 people start the check and 700 submit it. The quit rate is 30%. Of those 700, 620 are approved, 50 are rejected and 30 are waiting. The biggest loss is the 300 who quit, so start with the screens before "Submit".</p><p>Split the numbers by phone type, country and document type. One weak spot can hide inside a good average.</p>` },
      { type: 'prose', title: 'How to reduce verification drop-off in banking and lending apps', html: `<ul><li>List the documents before the first question, not in the middle.</li><li>Save progress, so people can come back when they have the right document.</li><li>If your rules allow it, show the person what they qualify for before you ask for ID.</li><li>Say how long the check takes and how you'll send the result.</li><li>When the online check fails, offer another route, such as a video call or a branch.</li></ul><p>Agree every change with your compliance team first.</p>` },
      { type: 'steps', title: 'How to find your worst step', items: [
        ['Map the steps', 'List every screen from signup to verified.'],
        ['Count who reaches each step', 'Your analytics shows where the biggest drop is.'],
        ['Watch real people', 'Watch about five people go through that step, in tests or session recordings, to see why they leave.'],
        ['Rate what you find', 'Mark each problem High, Medium or Low by how often it happens, how much it hurts and whether it lasts.'],
        ['Fix one thing, then measure', 'Track completion rate, retries per capture and time to verify, before and after each change.'],
      ] },
      { type: 'prose', title: 'Fewer drop-offs, same controls', html: '<p>Reducing friction must not weaken your checks. Some steps have to stay. Ask your compliance team which ones before you change a flow, then make those steps as clear as they can be.</p>' },
      { type: 'faq', title: 'Frequently asked questions' },
    ],
    related: [['ID upload UX checklist', '/guides/id-upload-ux-checklist/'], ['KYC onboarding process: the steps and where users drop off', '/guides/kyc-onboarding-process/'], ['KYC in crypto: what exchanges ask for, and where users quit', '/guides/kyc-crypto/'], ['How to explain an AI rejection to users', '/guides/explain-ai-rejections/'], ['UX audit', '/services/ux-audit/'], ['Don\'t A/B test your sign-up yet', '/guides/ab-test-sign-up/']],
  },
  {
    route: '/guides/kyc-crypto/', kind: 'guide', slug: 'kyc-crypto', topic: 'kyc', topicLabel: 'KYC & identity', coverBase: '/assets/guides/kyc-crypto/kyc-crypto-cover', coverAlt: 'KYC in crypto: where users quit. A phone scanning an ID card and a selfie, next to a crypto coin and two blockchain blocks',
    takeaways: [
      'Regulated exchanges must verify who their customers are. The UX question is when and how to ask, not whether.',
      "Most people stall on four things: details that don't match the ID, a document that isn't accepted, a wait with no time estimate, and a lockout after failed attempts.",
      'Ask for the minimum at sign-up, then ask for more only when the user reaches a step that needs it.',
    ], crumb: ['Guides', '/guides/'], name: 'KYC in crypto',
    title: 'KYC in Crypto: What Exchanges Ask and Where Users Quit | Sebs UX Studio',
    description: "KYC in crypto explained from the user's side: what exchanges ask for at sign-up and withdrawal, how long verification takes, and where users quit.",
    dek: "KYC in crypto is the identity check an exchange runs before you can deposit, trade or withdraw. Rules in the EU and most other markets now require it, so the check itself isn't going away. What decides whether people finish is how the exchange asks: what it says before the camera opens, how long it makes people wait, and what happens when a check fails.",
    h1: 'KYC in crypto: what exchanges ask for, and <span class="hl">where users quit</span>',
    published: '2026-12-12',
    updated: '2026-12-22',
    dateModified: '2026-12-22',
    read: 7,
    faqSeparate: true,
    faq: [
      ['What is KYC in crypto?', 'KYC (know your customer) in crypto is the identity check an exchange runs before you can deposit, trade or withdraw. It usually means entering your details, photographing a government ID and taking a selfie. Regulated exchanges are required to do it.'],
      ['How long does KYC verification take on a crypto exchange?', "It depends on the exchange and the case. Kraken, for example, says its standard check can be instant when it's automatic and about 45 minutes when it's manual. Some reviews take a few days."],
      ['Why did my crypto KYC verification fail?', "The most common reasons are details that don't match your ID exactly, a document type the exchange doesn't accept, an expired ID, or a photo with glare or cropped edges. Check the exchange's list of accepted documents for your country and retake the photo in even light."],
      ['Why does an exchange ask for more information when I withdraw?', "Under the Travel Rule, exchanges must collect and share information about the sender and the recipient of crypto transfers. In the EU this has applied since 30 December 2024. EU guidelines also set extra measures for transfers to and from self-hosted wallets, so some exchanges ask more about the wallet you're sending to."],
      ['Can a better UX weaken compliance?', 'No, as long as the required checks stay in place. Ask your compliance team which steps are fixed, then improve how users reach each one.'],
    ],
    related: [['Why users drop off at ID verification', '/guides/kyc-drop-off-ux/'], ['KYC onboarding process: the steps and where users drop off', '/guides/kyc-onboarding-process/'], ['KYC verification meaning: what it is and what users go through', '/guides/kyc-verification-meaning/']],
    blocks: [
      { type: 'short', title: 'Short answer', text: "KYC (know your customer) in crypto means an exchange checks your identity before it lets you move money. You usually give your name, date of birth and address, photograph a government ID, and take a selfie. Some exchanges also ask for proof of address or, for higher limits, more documents. Verification can take minutes, or a few days when a person has to review it. Users quit most often when their details don't match the ID exactly, when the exchange rejects a document without saying why, and when they're told to wait with no estimate." },
      { type: 'prose', html: '<p>New to the term? Read <a href="/guides/kyc-verification-meaning/">what KYC verification means</a>.</p>' },
      { type: 'prose', title: 'Why crypto exchanges ask for ID', html: `<p>Crypto exchanges are regulated much like payment companies. The global standard comes from the FATF, the international body that sets anti-money-laundering rules. In June 2025 it reported that 99 jurisdictions had passed or were passing laws for the "Travel Rule", which requires exchanges to send sender and recipient details with crypto transfers.</p><p>In the EU, two regulations have applied in full since 30 December 2024: MiCA (Regulation (EU) 2023/1114), which licenses crypto-asset service providers, and the recast Transfer of Funds Regulation (Regulation (EU) 2023/1113), which brings the Travel Rule to crypto. Under it, exchanges must collect, hold and share information about the sender and the recipient of a transfer.</p><p>For users, that means two moments of friction, not one: the ID check at the start, and more questions at the first withdrawal.</p>` },
      { type: 'table', title: 'What an exchange asks for, step by step', head: ['Step', 'What the user is asked for', 'Where users stall'], rows: [
        ['1. Sign-up', 'Email, password, country', "Choosing a country that doesn't match their ID, which can block verification later"],
        ['2. Personal details', 'Legal name, date of birth, address', 'Typing a name that differs slightly from the ID (a missing middle name, a different spelling)'],
        ['3. ID document', 'Photo of a passport, ID card or driving licence', "Glare, cropped edges, an expired ID, or a document type the exchange doesn't accept"],
        ['4. Selfie or video', 'A live selfie, sometimes a short video with the microphone on', 'Bad light, a hat or glasses, camera or microphone permission denied'],
        ['5. Proof of address (some exchanges, some users)', 'A recent bill or bank statement', 'Leaving the app to find a document, then never coming back'],
        ['6. Review', 'Nothing; the user waits', 'No time estimate, no status, no way to know if something went wrong'],
        ['7. First withdrawal', 'Recipient details, and sometimes questions about the receiving wallet', 'A new, unexpected form at the moment the user wants their money'],
      ] },
      { type: 'prose', html: `<h3>How long KYC verification takes</h3><p>It varies by exchange and by case. Kraken's help pages give a good example. Its standard check can be instant when it's automatic. A manual check takes about 45 minutes, and some reviews take a few days.</p><p>That gap is exactly why the waiting screen matters. A user who expects 2 minutes and waits a day assumes something broke. We compared <a href="/guides/how-long-does-kyc-verification-take/">how long KYC verification takes at 10 apps</a>.</p><h3>Verification levels and limits</h3><p>Many exchanges verify in tiers. Kraken, for example, has a standard verified level for individuals and a higher-limits level. The standard level allows cash deposits and withdrawals of "less than $100,000 per month"; the higher level raises that. Stripe's guide to crypto onboarding recommends the same pattern: ask for minimal information for small amounts, and collect more "only when usage triggers higher risk thresholds".</p><p>Tiers are good UX when users can see them. They're bad UX when the user only finds the next level when a withdrawal fails.</p>` },
      { type: 'prose', title: 'Six places crypto users quit, and how to fix each', html: '' },
      { type: 'cause', n: 1, title: "Details that don't match the ID", text: "The user types their name the way they always do. The ID says something slightly different. Verification fails, and the error doesn't say which field is wrong.", fix: 'Before the details form, tell users to copy their name and date of birth exactly as they appear on their ID. After the scan, show what the ID says next to what they typed, and let them correct it before submitting.', nng: 'Error prevention. It costs one line of text to stop a failure that costs a full retry.' },
      { type: 'cause', n: 2, title: "A document the exchange won't accept", text: "Users find out which documents are accepted after they've photographed the wrong one. Some exchanges don't accept residence permits, temporary paper IDs or expired documents. Some can't verify people whose ID comes from a different country than where they live.", fix: "Show the accepted documents for the user's country before the camera opens, including what isn't accepted. If their ID country and residence country don't match, say so at sign-up, not after the scan.", nng: 'Visibility and recognition rather than recall. The list should be on the screen, not in a help article.' },
      { type: 'cause', n: 3, title: "A photo that fails for reasons the user can't see", text: 'Glare, a cropped corner, a blurry frame. The exchange says "Upload failed" and the user tries the same thing again.', fix: 'Use a frame to line the card up, live hints about light and glare, and auto-capture when the card is in focus. When a photo fails, say why: "The photo has glare. Tilt the card away from the light."', nng: 'Help users recognise, diagnose and recover from errors. See the <a href="/guides/id-upload-ux-checklist/">ID upload UX checklist</a> for the full list.' },
      { type: 'cause', n: 4, title: 'A wait with no time estimate', text: "The review is running. The user sees a spinner, or nothing. They close the app, try again, or submit a second application, which Kraken's help page explicitly asks users not to do.", fix: `Say how long it usually takes, what happens next, and how they'll hear back. "Most checks finish in under 30 minutes. We'll email you. You can close the app." If it's taking longer than usual, say that too.`, nng: 'Visibility of system status. A wait with an estimate feels shorter than a wait without one.' },
      { type: 'cause', n: 5, title: 'A lockout after failed attempts', text: `After a few failed uploads, an app may block new attempts for a set time. From the user's side, this looks like being locked out for doing something wrong, with no idea what.`, fix: 'Before the last allowed attempt, warn the user and give them the most likely reason their earlier tries failed. If a cool-down starts, show when it ends and send a reminder. Offer a second route, such as the mobile app instead of desktop, or a person to contact.', nng: 'User control and freedom. A lockout with a timer and a reason is a pause; a lockout without one is a dead end.' },
      { type: 'cause', n: 6, title: 'New questions at the first withdrawal', text: "The user verified, deposited and traded. Now they want to withdraw, and the exchange asks for recipient details or questions about the receiving wallet. It feels like the exchange is holding their money.", fix: 'Tell users during onboarding that withdrawals may need extra details, and why. At the withdrawal step, explain the rule in one sentence and pre-fill what you already know.', nng: 'Match between the system and the real world. The rule is legal; the explanation has to be human.' },
      { type: 'table', title: 'What the published sources say', head: ['Finding', 'Figure', 'Source'], rows: [
        ['Jurisdictions with Travel Rule laws passed or in progress', '99', 'FATF, Targeted Update on Virtual Assets, June 2025'],
        ['EU Travel Rule for crypto (TFR) and MiCA apply in full', 'From 30 December 2024', 'CSSF, July 2023; EBA, July 2024'],
        ['Verification time at Kraken (standard level)', 'Instant if automatic, about 45 minutes if manual', 'Kraken Support, updated 14 December 2026'],
        ['Recommended approach', 'Minimal info first, more only at higher-risk thresholds', 'Stripe, Crypto onboarding best practices, February 2026'],
      ], note: 'These describe rules and individual exchanges, not industry-wide drop-off. Your own completion rate for each step is the number that matters.' },
      { type: 'steps', title: 'How to find your worst step', items: [
        ['Map the steps', 'List every screen from sign-up to first withdrawal, including the withdrawal checks.'],
        ['Count who reaches each step', 'Your analytics shows where the biggest drop is. The <a href="/guides/drop-off-method/">Drop-off Method</a> shows how.'],
        ['Watch real people', 'Watch about five people go through that step, in tests or session recordings, to see why they leave.'],
        ['Fix one thing, then measure', 'Track completion rate, retries per capture, time to verify and support tickets about verification, before and after each change.'],
      ] },
      { type: 'prose', title: 'Fewer drop-offs, same controls', html: '<p>None of these fixes remove a check. They change what users see before, during and after it. Ask your compliance team which steps are fixed and which thresholds trigger more checks, then make each required step as clear as it can be.</p>' },
      { type: 'faq', title: 'Frequently asked questions' },
      { type: 'prose', html: '<p>Losing users between sign-up and first trade? A 5-day UX audit finds the step and ranks the fixes. <a href="/services/ux-audit/">See UX audit services</a></p>' },
      { type: 'sources', title: 'Sources', html: `<ul><li>FATF, "FATF urges stronger global action to address Illicit Finance Risks in Virtual Assets" (26 June 2025): <a href="https://www.fatf-gafi.org/en/publications/Fatfrecommendations/targeted-update-virtual-assets-vasps-2025.html" target="_blank" rel="noopener">https://www.fatf-gafi.org/en/publications/Fatfrecommendations/targeted-update-virtual-assets-vasps-2025.html</a></li><li>CSSF, "Regulation on Markets in Crypto-Assets (MiCA) and Regulation on information accompanying transfers of funds and certain crypto-assets" (6 July 2023): <a href="https://www.cssf.lu/en/2023/07/regulation-on-markets-in-crypto-assets-mica-and-regulation-on-information-accompanying-transfers-of-fund-and-certain-crypto-assets/" target="_blank" rel="noopener">https://www.cssf.lu/en/2023/07/regulation-on-markets-in-crypto-assets-mica-and-regulation-on-information-accompanying-transfers-of-fund-and-certain-crypto-assets/</a></li><li>EBA, "EBA issues Travel Rule guidance to tackle money laundering and terrorist financing in transfers of funds and crypto-assets" (4 July 2024): <a href="https://www.eba.europa.eu/publications-and-media/press-releases/eba-issues-travel-rule-guidance-tackle-money-laundering-and-terrorist-financing-transfers-funds-and" target="_blank" rel="noopener">https://www.eba.europa.eu/publications-and-media/press-releases/eba-issues-travel-rule-guidance-tackle-money-laundering-and-terrorist-financing-transfers-funds-and</a></li><li>Kraken Support, "Verification levels explained" (updated 15 December 2026): <a href="https://support.kraken.com/hc/en-us/articles/360001395743-Verification-levels-explained" target="_blank" rel="noopener">https://support.kraken.com/hc/en-us/articles/360001395743-Verification-levels-explained</a></li><li>Kraken Support, "Verification processing time" (updated 14 December 2026): <a href="https://support.kraken.com/articles/201648073-verification-processing-time" target="_blank" rel="noopener">https://support.kraken.com/articles/201648073-verification-processing-time</a></li><li>Stripe, "Crypto onboarding best practices" (updated 17 February 2026): <a href="https://stripe.com/ie/resources/more/crypto-onboarding-best-practices" target="_blank" rel="noopener">https://stripe.com/ie/resources/more/crypto-onboarding-best-practices</a></li></ul>` },
    ],
  },
  {
    route: '/guides/kyc-verification-meaning/', kind: 'guide', slug: 'kyc-verification-meaning', topic: 'kyc', topicLabel: 'KYC & identity', coverBase: '/assets/guides/kyc-verification-meaning/kyc-verification-meaning-cover', coverAlt: 'KYC verification: what it means. An ID card with a check mark next to a phone showing a selfie frame.',
    takeaways: [
      'KYC stands for "know your customer". Verification is the step where the company checks the identity details the customer gives.',
      'It usually means matching a name and date of birth to a government ID, and confirming the person holding it is real.',
      "Most failures come from the user side: details that don't match, documents that aren't accepted, and no explanation of what went wrong.",
    ], crumb: ['Guides', '/guides/'], name: 'KYC verification meaning',
    title: 'KYC Verification Meaning: What It Is and How It Works | Sebs UX Studio',
    description: 'KYC verification explained in plain English: what the term means, what users are asked for, and where the process goes wrong.',
    dek: 'KYC verification is the process of confirming that a customer is who they say they are. For the company, it is a compliance step. For the person going through it, it is a set of forms, a document photo and a selfie, and a wait for a decision.',
    h1: 'KYC verification meaning: what it is and what users go through',
    published: '2026-12-17',
    updated: '2026-12-19',
    dateModified: '2026-12-19',
    read: 5,
    faqSeparate: true,
    faq: [
      ['What does KYC verification mean?', "KYC verification is the process of confirming a customer's identity before a company lets them open an account or use a service. It usually involves an ID document, personal details and a selfie."],
      ['What does KYC stand for?', 'KYC stands for "know your customer". It comes from banking and anti-money-laundering rules.'],
      ['What is the difference between KYC and KYB?', 'KYC checks individual customers. KYB, or "know your business", checks companies, including their registration, ownership and the people who control them.'],
      ['Why does a company ask for my ID?', 'Regulated companies must confirm who their customers are to prevent fraud and money laundering. The check is required by law in many countries, even when the company wants a smooth sign-up.'],
      ['How long does KYC verification take?', 'It depends on the company and on whether the case needs a manual review. Some checks finish in minutes; others take longer. A good company tells you the expected time while you wait.'],
      ['What does "KYC verification failed" mean?', "It means the company couldn't confirm your identity from what you submitted. Common causes are details that don't match your ID, a blurry or glared document photo, a selfie that doesn't match the ID photo, or a document type the company doesn't accept. A good company tells you which one it was and lets you redo just that step."],
      ['What does "KYC pending" mean?', "Your details have been submitted and are waiting for a decision. Some checks finish within minutes; others need a person to review them. While it's pending, you usually can't use features that move money."],
      ['Can I use a financial app without KYC verification?', 'Usually only in a limited way. Regulated companies must verify customers before allowing certain actions, such as sending money or raising limits. Some let you explore the app first and ask for verification when you reach those actions.'],
    ],
    related: [['KYC in crypto: what exchanges ask for, and where users quit', '/guides/kyc-crypto/'], ['KYC onboarding process: the steps and where users drop off', '/guides/kyc-onboarding-process/'], ['Why users drop off at ID verification', '/guides/kyc-drop-off-ux/']],
    blocks: [
      { type: 'short', title: 'Short answer', text: "KYC verification means checking a customer's identity before a company lets them open an account, use a service or move money. The customer provides personal details and an ID document. The company compares them against the document and, often, against a live selfie or a database. The result is either approved, rejected, or sent for a manual review." },
      { type: 'prose', title: 'Where the term comes from', html: `<p>The Financial Action Task Force (FATF) is the international body that sets anti-money-laundering standards. Countries base their own KYC rules on those standards.</p><p>The same logic now applies to fintechs, payment companies and crypto exchanges. Many of them are regulated as financial businesses, so they must run the same checks.</p>` },
      { type: 'prose', title: 'What verification actually checks', html: `<p>Verification usually covers three questions:</p><ul><li><strong>Is the identity real?</strong> The company checks the ID document, often for signs of tampering or forgery.</li><li><strong>Does the person match the ID?</strong> A selfie or short video is compared with the photo on the document.</li><li><strong>Is the person allowed to use the service?</strong> The company checks the details against watchlists, sanctions lists and sometimes address records.</li></ul><p>Some companies also check the person again later, for example when they reach a higher limit or change their details. That is ongoing monitoring, a separate step from the first verification.</p>` },
      { type: 'table', title: 'What the user sees', head: ['Step', 'What the user is asked for', 'Where it goes wrong'], rows: [
        ['1. Personal details', 'Full legal name, date of birth, address', "A name that differs slightly from the ID, or a country that doesn't match"],
        ['2. ID document', 'Photo of a passport, ID card or driving licence', "Glare, cropped edges, or a document type the company doesn't accept"],
        ['3. Selfie or video', 'A live photo, sometimes a short video', 'Poor light, a face covering, or camera permission denied'],
        ['4. Review', 'Nothing; the user waits', 'No time estimate, and no way to tell whether something failed'],
        ['5. Decision', 'Approval, rejection or a request for more documents', 'A rejection with no reason given'],
      ] },
      { type: 'table', title: 'Worked example: one KYC check from start to finish', intro: `<p><em>Illustrative example, not client data. Ovalto is the fictional payments product from our <a href="/guides/ux-audit-report-example/">sample UX audit report</a>.</em></p><p>A small-business owner signs up for Ovalto to pay suppliers abroad. Before she can send money, Ovalto has to verify her identity.</p><p><strong>1. Personal details.</strong> She types her first and last name. Her passport also shows a middle name. The form accepts it without comment.</p><p><strong>2. ID document.</strong> She photographs her passport on a desk under a lamp. The app takes the photo without checking it.</p><p><strong>3. Selfie.</strong> The app asks for camera access. She allows it and takes a selfie.</p><p><strong>4. Review.</strong> The screen says "We're reviewing your details." There's no time estimate, so she keeps the app open and waits.</p><p><strong>5. Decision.</strong> The next day she gets an email: "We couldn't verify your identity." It gives no reason. She doesn't know whether to fix her name, retake the photo or give up.</p><p><strong>What went wrong, and the fix for each step</strong></p>`, head: ['Step', 'What went wrong', 'Fix'], rows: [
        ['Personal details', "The typed name didn't match the passport, and nothing flagged it.", 'Ask for the name exactly as it appears on the ID, and show an example.'],
        ['ID document', "Lamp glare hid part of the passport, and the app didn't check the photo.", 'Check the photo for glare and cropping before upload, and say what to change.'],
        ['Review', 'No time estimate, so she waited with the app open.', 'Say how long the review usually takes and that she can close the app.'],
        ['Decision', 'The rejection gave no reason and no next step.', 'Name the problem in one sentence and link straight to the step that needs redoing.'],
      ], note: 'None of these fixes changes what the check requires. They change how clearly it is explained, which is where most avoidable drop-off happens.' },
      { type: 'prose', title: 'Verification versus KYB', html: `<p>KYC is about individual customers. KYB, or "know your business", applies the same idea to companies. Instead of an ID document, the company asks for registration papers, company ownership details and the identity of the people who control it. The meaning of "verification" is the same, but the documents and the people checked are different.</p>` },
      { type: 'prose', title: 'Why the process causes drop-off', html: `<p>People abandon verification for predictable reasons. The check asks for documents they don't have to hand, it rejects them without saying which field was wrong, or it leaves them waiting with no estimate. Each of these is a design problem, not a compliance requirement. The check itself has to stay; the way it is explained and paced does not.</p>` },
      { type: 'prose', title: 'What good verification UX looks like', html: `<ul><li><strong>Say what is needed before the camera opens.</strong> List the accepted documents for the user's country.</li><li><strong>Match the details to the ID before submitting.</strong> Show the user what the document says next to what they typed.</li><li><strong>Explain every failure in one plain sentence.</strong> "The photo has glare. Tilt the card away from the light."</li><li><strong>Give a time estimate and a status.</strong> Tell the user how long the review usually takes and that they can close the app.</li></ul><p>For a fuller set of causes and fixes, see <a href="/guides/kyc-crypto/">KYC in crypto: what exchanges ask for, and where users quit</a>.</p>` },
      { type: 'faq', title: 'Frequently asked questions' },
      { type: 'prose', html: '<p>Losing users at the verification step? A 5-day UX audit finds where the drop-off happens and ranks the fixes. <a href="/services/ux-audit/">See UX audit services</a></p>' },
      { type: 'sources', title: 'Sources', html: `<ul><li>FATF, "The FATF Recommendations" (as amended June 2026): <a href="https://www.fatf-gafi.org/en/publications/Fatfrecommendations/Fatf-recommendations.html" target="_blank" rel="noopener">https://www.fatf-gafi.org/en/publications/Fatfrecommendations/Fatf-recommendations.html</a></li><li>Okta, "The KYC Verification Process" (Identity 101): <a href="https://www.okta.com/identity-101/kyc-verification/" target="_blank" rel="noopener">https://www.okta.com/identity-101/kyc-verification/</a></li></ul>` },
    ],
  },
  {
    route: '/guides/how-long-does-kyc-verification-take/', kind: 'guide', slug: 'how-long-does-kyc-verification-take', topic: 'kyc', topicLabel: 'KYC & identity', coverBase: '/assets/guides/how-long-does-kyc-verification-take/how-long-does-kyc-verification-take-cover', coverAlt: 'How long does KYC verification take? A phone showing an ID check in progress, next to a clock.',
    takeaways: [
      'Four apps say the check usually takes under an hour, three say up to a day, and three say longer than a day.',
      'Six of the 10 say it can take longer than usual. Four of those say how much longer.',
      'The wait is a design problem as much as a compliance one. A time, a status and a next step fix most of it.',
    ], crumb: ['Guides', '/guides/'], name: 'How long does KYC verification take?',
    title: 'How Long Does KYC Verification Take? 10 Apps Compared | Sebs UX Studio',
    description: 'KYC verification can take minutes or several working days. See what 10 apps, from bunq to Revolut, tell their users, and how to design the wait.',
    h1: 'How long does KYC verification take? What 10 apps tell their users',
    published: '2026-12-22',
    read: 5,
    related: [['KYC verification meaning: what it is and what users go through', '/guides/kyc-verification-meaning/'], ['Why users drop off at ID verification', '/guides/kyc-drop-off-ux/'], ['How to explain an AI rejection', '/guides/explain-ai-rejections/']],
    blocks: [
      { type: 'short', title: 'Short answer', text: `Often a few minutes if the check is automatic, and one to three working days if it isn't. We read the help pages of 10 well-known apps. The stated times run from instant to seven working days.` },
      { type: 'table', title: 'What 10 apps say', intro: `<p>These are the times each company gives on its own help pages. We didn't measure them.</p>`, head: ['App', 'Usual time', 'If it takes longer', 'How you\'ll hear'], rows: [
        [`<a href="https://support.kraken.com/articles/201648073-verification-processing-time" target="_blank" rel="noopener">Kraken</a> (standard level)`, `Instant if automatic, about 45 minutes if manual`, `A few days`, `Email`],
        [`<a href="https://help.bunq.com/articles/how-do-i-access-the-money-on-my-unverified-bunq-account" target="_blank" rel="noopener">bunq</a>`, `Under 5 minutes`, `<a href="https://help.bunq.com/articles/how-to-open-an-account-in-5-minutes" target="_blank" rel="noopener">Up to 10 hours</a>`, `Notification`],
        [`<a href="https://support.upwork.com/hc/en-us/articles/360000563227-How-to-verify-your-identity-with-a-government-ID" target="_blank" rel="noopener">Upwork</a>`, `Minutes`, `3 to 5 business days for a manual review`, `Email if they need more`],
        [`<a href="https://www.airbnb.com/help/article/1237" target="_blank" rel="noopener">Airbnb</a>`, `Under 1 hour`, `Can take longer, no time given`, `Not stated`],
        [`<a href="https://help.starlingbank.com/joint/topics/account-management/ive-applied-for-an-account-how-long-does-it-take-to-open/" target="_blank" rel="noopener">Starling Bank</a> (whole application)`, `Under 24 hours in most cases`, `Not stated`, `Notification`],
        [`<a href="https://support.stripe.com/questions/documents-for-identity-and-home-address-verification" target="_blank" rel="noopener">Stripe</a>`, `Up to 24 hours`, `Not stated`, `Not stated`],
        [`<a href="https://help.revolut.com/en-US/help/profile-and-plan/profile-plan/verifying-identity/im-unable-to-verify-my-identity/" target="_blank" rel="noopener">Revolut</a>`, `Up to 1 business day`, `Up to 7 business days`, `Email and in the app`],
        [`<a href="https://wise.com/help/articles/2949782/guide-to-getting-verified" target="_blank" rel="noopener">Wise</a>`, `1 to 2 working days`, `Not stated`, `Email`],
        [`<a href="https://www.paypal.com/us/cshelp/article/how-do-i-confirm-my-identity-cip-help606" target="_blank" rel="noopener">PayPal</a> (US)`, `Within 2 business days`, `Can take longer, no time given`, `Not stated`],
        [`<a href="https://help.venmo.com/cs/articles/customer-identification-document-requirements-vhel168" target="_blank" rel="noopener">Venmo</a>`, `Up to 3 business days`, `Not stated`, `Email or in the app`],
      ], note: `<em>Checked 22 December 2026. "Not stated" means we didn't find it on the pages we read. Times can differ by country and account type.</em>` },
      { type: 'prose', title: 'Why some checks take minutes and others take days', html: `<p>Most of the difference comes down to one thing: whether a person has to look.</p><ul><li><strong>Automatic checks</strong> compare your document, your details and sometimes a selfie. They can finish while you wait.</li><li><strong>Manual reviews</strong> go into a queue. Upwork and Kraken both separate the two, and the manual one is the slow one.</li></ul><p>Common reasons a check goes to a person: a blurred or cropped photo, a name that doesn't match the ID, or an unusual document.</p><p><strong>If you're the one waiting:</strong> check your email and the app before you do anything else. Don't upload again unless you're asked to. Kraken says that sending your documents again won't help.</p>` },
      { type: 'prose', title: 'What the help pages leave out', html: `<p>Three gaps came up again and again.</p><ol><li><strong>The slow case.</strong> Six apps say it can take longer. Airbnb and PayPal don't say how long, so nobody can tell when "longer" becomes "something is wrong".</li><li><strong>What you can do meanwhile.</strong> Eight of the 10 pages don't say what you can or can't do while you wait. Airbnb and bunq do.</li><li><strong>How you'll find out.</strong> Four of the 10 pages don't clearly say how the final result arrives.</li></ol>` },
      { type: 'prose', title: 'How to design the wait', html: `<p>You can't always make the check faster. You can make the wait clear. <a href="https://www.nngroup.com/articles/designing-for-waits-and-interruptions/" target="_blank" rel="noopener">Nielsen Norman Group</a> advises showing time remaining for any wait over 10 seconds, or a list of finished and remaining steps when you can't estimate it.</p><p>Put these five things on the waiting screen:</p><ol><li><strong>What's happening now.</strong> "We're checking your ID."</li><li><strong>The usual time.</strong> Use your own data, not a guess.</li><li><strong>The slow case.</strong> Say how long a manual review takes.</li><li><strong>What they can do now.</strong> List it, even if it's short.</li><li><strong>How they'll hear, and who to contact.</strong> Name the channel and when to get in touch.</li></ol><h3>Before and after</h3><p><em>Illustrative example. Ovalto is a fictional product, and the times are made up.</em></p><div class="cp-ba"><div class="cp-ba-b"><p class="cp-ba-l">Before</p><p>Under review. We'll get back to you soon.</p></div><div class="cp-ba-a"><p class="cp-ba-l">After</p><p><strong>We're checking your ID</strong></p><p>This usually takes about 10 minutes. If someone on our team needs to look, it can take up to 2 working days.</p><p>We'll email you and send a notification. You can close the app.</p><p><strong>While you wait:</strong> you can explore your account and add a payee. You can send money once we're done.</p><p>Nothing after 2 working days? Message us.</p></div></div><p>If the check fails, the next screen matters just as much. See <a href="/guides/explain-ai-rejections/">how to explain a rejection</a>.</p>` },
      { type: 'prose', title: 'A 5-point check for your own product', html: `<ul><li>The waiting screen gives a time, not "soon".</li><li>It says what happens in the slow case.</li><li>It says what people can do now.</li><li>It says how they'll get the result.</li><li>Your help page and your app give the same time.</li></ul><p>Not sure where people leave? Start with <a href="/guides/kyc-drop-off-ux/">why users drop off at ID verification</a>, or see <a href="/services/ux-audit/">what our UX audit covers</a>.</p>` },
      { type: 'faq', title: 'Questions people ask', items: [
        ['Why is my KYC verification taking so long?', `It has probably gone to a manual review. That can happen when a photo is unclear, your details don't match your ID, or the company is busy.`],
        ['Can I use my account while KYC is pending?', `It depends on the company. bunq, for example, says you can't use the account for regular banking until the check is done.`],
        ['Should I submit my documents again?', `Only if you're asked to. A second upload may not speed anything up.`],
        ['What does KYC mean?', `It stands for "know your customer". Here's <a href="/guides/kyc-verification-meaning/">what KYC verification means and what gets checked</a>.`],
      ] },
      { type: 'prose', title: 'How we did this', html: `<p>On 22 December 2026 we read the public help pages of 10 finance, crypto and marketplace apps and noted what each one says about identity checks. We chose well-known products whose help pages give a time, so this isn't a sample of the whole market. We didn't create accounts or time any checks. For Kraken we read a copy of the page saved on 17 December. If a company has changed its page, <a href="/start/">tell us</a> and we'll update it.</p>` },
      { type: 'sources', title: 'Sources', html: `<ul><li>The help pages linked in the table</li><li>Nielsen Norman Group, "Designing for Long Waits and Interruptions": <a href="https://www.nngroup.com/articles/designing-for-waits-and-interruptions/" target="_blank" rel="noopener">https://www.nngroup.com/articles/designing-for-waits-and-interruptions/</a></li></ul>` },
    ],
  },
  {
    route: '/guides/id-upload-ux-checklist/', kind: 'guide', slug: 'id-upload-ux-checklist', topic: 'kyc', topicLabel: 'KYC & identity', coverAlt: 'Illustration: a phone scanning an ID card inside a frame, with a green tick.',
    takeaways: [
      'Review the ID upload and selfie steps on a real phone, on a slow connection, in poor light, and mark every line you can\'t tick.',
      'The checks cover before, during and after capture, permissions, failures, selfie and liveness, and accessibility.',
      'Rate each unticked line High, Medium or Low, and fix the High one nearest the step where most users leave first.',
    ], crumb: ['Guides', '/guides/'], name: 'ID upload UX checklist',
    title: 'ID Upload UX Checklist for KYC Flows | Sebs UX Studio',
    description: 'A practical checklist for ID upload and selfie steps: before capture, during capture, after capture and what to show when it fails.',
    eyebrow: 'Guide · Checklist',
    h1: 'ID upload UX checklist for <span class="hl">KYC flows</span>',
    published: '2026-11-01',
    blocks: [
      { type: 'prose', html: '<p>Use this list to review the ID upload and selfie steps of your flow. Each group starts from a usability principle, and each line is one thing to check. Adjust it to your own risk and compliance requirements. New to identity checks? Start with <a href="/guides/kyc-verification-meaning/">KYC verification meaning</a>.</p>' },
      { type: 'figure', src: wk('kyc-id-upload-redesign-screen-2.webp'), w: 1176, h: 840, alt: 'A guided ID scan screen and a selfie screen', caption: 'A guided scan screen and a selfie screen (concept).' },
      { type: 'prose', title: 'How to use it', html: `<p>Go through your flow on a real phone, on a slow connection, in poor light. Mark every line you cannot tick.</p><p>Then rate each unticked line High, Medium or Low by how often it happens, how much it hurts and whether it lasts. The first fix is the High one nearest the step where most users leave. Not sure which step that is? Use the <a href="/guides/drop-off-method/">Drop-off Method</a>.</p>` },
      { type: 'check', title: 'Before capture', nng: 'Visibility of system status, and match between the system and the real world: tell people what is happening, in words they know.', items: ['Say which documents you accept before the user opens the camera', 'Say why you need it, in one line', 'Say how long it takes, for example "About 2 minutes"', 'Show the step count, for example "Step 2 of 4"', 'Let users pick the document type and show a sample of a good photo', 'Ask only for the data you need, and say why you need it'] },
      { type: 'check', title: 'Permissions and handoffs', nng: 'Give a reason, ask in context, and make a refusal reversible. People are more likely to grant access when they are told why.', items: ['Explain why you need the camera before the browser asks: "[Product] would like to use your camera so that you can scan your ID."', 'Ask at the moment the user is about to take the photo, not on the first screen', 'If permission is denied, say what is missing and link to the settings so it can be turned on', 'If a third-party page or SDK opens, keep the look and wording consistent and tell users it is a trusted step'] },
      { type: 'check', title: 'During capture', nng: 'Error prevention: stop the bad photo before it happens, instead of reporting it afterwards.', items: ['Show a framing guide that matches the shape of the document', 'Give live hints about light, glare and blur', 'Capture automatically when the document is in focus, with a manual button as a backup', 'Keep the camera view large and keep text out of it', 'Offer a file upload for people who cannot use the camera'] },
      { type: 'check', title: 'After capture', nng: 'Visibility of system status: use a looping animation for short waits, percent done from about 10 seconds, and a status tracker for minutes or hours.', items: ['Show a preview with "Retake" and "Use this photo"', 'Check the photo on the device for blur, glare and cut-off edges, and say what failed', 'Show a clear "checking" state with an estimated wait', 'Save progress, so users can leave and come back', 'Show success only when the result is final, and say "pending" until then', 'Say what happens next, and how users will hear the result'] },
      { type: 'check', title: 'When it fails', nng: 'Help users recognize, diagnose and recover from errors: make the message easy to notice, write it in plain language, name the specific problem, do not blame the user and keep what they typed.', items: ['Say what went wrong in plain words', 'Say how to fix it, and show an example', 'Put the message next to what failed, and do not rely on color alone', 'Let users retry without starting over', 'After two failed tries, offer another way: another document, an upload or a person', 'Keep raw error codes out of the user\'s view and log them for your team'] },
      { type: 'check', title: 'Selfie and liveness', nng: 'User control and flexibility: ask for as little as you need and leave people another route.', items: ['Ask for as few actions as your risk model allows', 'Explain each action in one line before the camera starts', 'Show a face outline and a live hint such as "Look straight ahead"', 'Test the prompts with glasses, head coverings and low light', 'Offer another way for people who cannot do an action'] },
      { type: 'check', title: 'Accessibility', nng: 'Face checks reject people with disabilities more often, and a passport fallback fails people whose hands shake. Do not leave anyone without a route.', items: ['Test with people who have disabilities, not only with your own team', 'Offer another route if a face check or a steady hand is required', 'Pair every status color with an icon and words', 'Keep text readable on small phones and in bright light'] },
      { type: 'note', html: 'Want all 36 checks? <a href="/#checklist">Get the free checklist (PDF)</a>' },
    ],
    related: [['Why users drop off at ID verification', '/guides/kyc-drop-off-ux/'], ['KYC ID upload: audit and redesign (concept)', '/work/kyc-id-upload-redesign/'], ['UX audit', '/services/ux-audit/'], ['How to write error messages: what happened + what to do now', '/guides/error-messages/']],
  },
  {
    route: '/guides/explain-ai-rejections/', kind: 'guide', slug: 'explain-ai-rejections', topic: 'ai', topicLabel: 'AI products', coverAlt: 'Illustration: a rejection card with a red cross, and a speech bubble that asks “why?”.',
    takeaways: [
      'Users need three things from a rejection: why it happened, what to do next, and a way to reach a person.',
      'Four patterns work: a plain-language reason, what to change, a retry that keeps progress, and a person to talk to.',
      'When a reason can\'t be shown, use a general one such as “We could not verify your details”, and still give a next step and a way to reach a person.',
    ], crumb: ['Guides', '/guides/'], name: 'How to explain an AI rejection to users',
    title: 'How to Explain an AI Rejection to Users | Sebs UX Studio',
    description: 'When an automated check says no, users need a reason and a next step. Patterns for plain-language reasons, retries and human review.',
    eyebrow: 'Guide · AI products',
    h1: 'How to explain an <span class="hl">AI rejection</span> to users',
    published: '2026-11-01',
    blocks: [
      { type: 'prose', html: '<p>When an automated check says no, most screens show "Not approved" and a Try again button. The user does not know what to change, so they leave or write to support. If it\'s an identity check, see <a href="/guides/kyc-verification-meaning/">what KYC verification means</a> and what users go through.</p>' },
      { type: 'figure', src: gd('ai-rejection-before-after.webp'), w: 2400, h: 1100, alt: 'A rejection screen that only says Not approved, next to one that gives a reason, a way to retry and a way to talk to a person', caption: 'The same rejection, before and after.' },
      { type: 'prose', title: 'What users need', html: `<p>Three things: why it happened, what to do next, and a way to reach a person if they disagree. Without them, a rejection feels like a wall, and people stop trusting the product.</p><p>Three usability principles apply: help users recognize and recover from errors, give people control and a way out, and keep the system's status visible.</p>` },
      { type: 'cards', title: 'Four patterns that work', items: [
        ['A plain-language reason', '"The photo was blurry, so we could not read the number." Not an error code.'],
        ['What to change', 'Tell people the specific thing to fix, and show an example if it helps.'],
        ['A retry that keeps progress', 'Let users try again without re-entering everything.'],
        ['A person to talk to', 'A visible way to reach support, or to ask for a manual review.'],
      ] },
      { type: 'cards', title: 'What goes wrong with AI results', items: [
        ['Rejections without reasons', 'Users cannot tell why an AI check failed, so they retry blindly or leave. Show the specific cause in plain words.'],
        ['Scores that mean nothing', 'Users do not know how a confidence score is computed. Explain the score, or drop it.'],
        ['No way to contest', 'People need an accessible way to correct a wrong result. One study of 26 blind users found that their corrections were ignored and the errors repeated.'],
        ['All-or-nothing results', 'A result that is mostly right forces people to accept it or start over. Let them edit or undo.'],
        ['Too much automation', 'Users lose control when the system acts without their input. Start with approval steps and add automation as trust builds.'],
      ] },
      { type: 'table', title: 'Write it like this', head: ['Instead of', 'Say'], rows: [
        ['Not approved.', 'We could not read your ID. The photo was blurry. Retake it in good light.'],
        ['Verification failed (error 4021).', 'Your selfie did not match the photo on your ID. Try again in good light, or talk to a person.'],
        ['Try again.', 'Retake photo. Your other answers are saved.'],
      ], note: 'The same rules as any error message: plain language, a specific problem, no blame and a way to fix it.' },
      { type: 'prose', title: 'What you may not be able to say', html: '<p>Some reasons cannot be shown, for example when saying them would help a fraudster. In that case, use a general reason such as "We could not verify your details", and still give a next step and a way to reach a person.</p><p>Ask your compliance or legal team which rules about automated decisions apply where you operate. Some rules expect an explanation or a human review. This guide is design advice, not legal advice.</p>' },
    ],
    related: [['Why users drop off at ID verification', '/guides/kyc-drop-off-ux/'], ['ID upload UX checklist', '/guides/id-upload-ux-checklist/'], ['UX audit', '/services/ux-audit/'], ['AI should feel accountable, not magical', '/guides/accountability-check/']],
  },
  {
    route: '/guides/drop-off-method/', kind: 'guide', slug: 'drop-off-method', topic: 'audits', topicLabel: 'UX audits', coverAlt: 'Illustration: a funnel of narrowing steps with one step marked red and drops falling out.',
    takeaways: [
      'Find the step: map the flow, count how many people reach each step, and work on the biggest drop first.',
      'Prove the why with analytics, session recordings or 5 real people trying the flow.',
      'Fix that step first, and agree how to measure it before anyone builds it.',
    ], crumb: ['Guides', '/guides/'], name: 'The Drop-off Method: find it, prove it, fix it',
    title: 'The Drop-off Method: How to Fix User Drop-off | Sebs UX Studio',
    description: 'A 3-step method for fixing sign-up and onboarding drop-off: find the step, prove why people leave, fix that step first. How every Sebs UX audit works.',
    dek: 'To fix user drop-off, first find the one step where most people quit by counting how many users reach each step. Then prove why they leave with analytics, session recordings or five user tests. Fix that step first, and agree how you\'ll measure success before anyone builds it.',
    eyebrow: 'Guide · Method',
    h1: 'The Drop-off Method: find it, prove it, fix it',
    updated: '2026-12-08',
    published: '2026-11-17',
    blocks: [
      { type: 'prose', html: `<p>User drop-off is when people start a flow, like sign-up, onboarding or an ID check, and leave before they finish it. The drop-off rate for a step is the share of people who reach that step but don't reach the next one.</p><p>Most teams guess where their sign-up loses people. Then they redesign the screens they dislike most. Here's how to fix user drop-off in sign-up and onboarding.</p><p>Sign-ups don't move, because people were quitting somewhere else.</p><p>The Drop-off Method is how I avoid that. It has three steps, always in this order.</p>` },
      { type: 'prose', title: 'How to fix user drop-off: find the step first', html: `<p>Map every step of the flow, from the first click to the first useful moment. Then count how many people reach each step.</p><div class="cp-tbl cp-tbl-fit" tabindex="0" role="region" aria-label="How to fix user drop-off: find the step first (scrolls sideways on small screens)"><table><thead><tr><th>Step</th><th>People who reach it (example)</th></tr></thead><tbody><tr><td>Sign up</td><td>1,000</td></tr><tr><td>Verify email</td><td>820</td></tr><tr><td>Company details</td><td>410</td></tr><tr><td>Connect bank</td><td>370</td></tr><tr><td>First payment</td><td>300</td></tr></tbody></table></div><p><em>Example numbers, not client data.</em></p><p>Here the biggest drop is between "Verify email" and "Company details": half the people leave. That is the step to work on. Everything else waits.</p><p>You can do this yourself in about 10 minutes with any analytics tool that shows a funnel.</p>` },
      { type: 'prose', title: '02 Prove the why', html: `<p>A funnel tells you <strong>where</strong> people leave. It doesn't tell you <strong>why</strong>.</p><p>To find the why, I use whatever the product has:</p><ul><li><strong>Analytics</strong> for patterns: device, traffic source, time spent on the step.</li><li><strong>Session recordings</strong> to watch real attempts.</li><li><strong>5 real people</strong> trying the flow while thinking out loud.</li></ul><p>Five people is enough to see the biggest problems. It isn't a statistic. It's a way to stop guessing.</p>` },
      { type: 'prose', title: '03 Fix that step first', html: `<p>Design the fix for that one step, and agree how to measure it <strong>before</strong> anyone builds it. For example: "More than 60% of people who reach Company details finish it."</p><p>Then ship, measure, and move to the next biggest drop.</p>` },
      { type: 'prose', title: 'Why the order matters', html: `<p>Most redesigns start at step 3. They fix screens without knowing whether those screens were the problem.</p><p>The steps are simple. The order is the point.</p>` },
      { type: 'prose', title: 'Use it on your own sign-up', html: `<ol><li>Open your sign-up funnel in analytics.</li><li>Write down how many people reach each step.</li><li>Circle the biggest drop.</li><li>Watch 5 people try that step.</li><li>Fix what you saw, and decide how you'll measure it.</li></ol><p>See how these findings are presented in a <a href="/guides/ux-audit-report-example/">sample UX audit report</a>, or see what the <a href="/services/ux-audit/">five-day UX audit</a> covers.</p><p>Working on identity checks? Read <a href="/guides/kyc-drop-off-ux/">KYC drop-off UX</a>, or see our <a href="/services/ux-audit/">UX audit services</a>.</p><p>Working on a SaaS product? Use the <a href="/guides/saas-onboarding-checklist/">30-day SaaS onboarding checklist</a>.</p><p>Every audit I run follows these three steps. If you'd like me to run it on your product, <a href="/start/" data-ba="guide_body">book an audit</a> or ask for a free 3-point teardown.</p>` },
    ],
    related: [['Don\'t A/B test your sign-up yet', '/guides/ab-test-sign-up/'], ['10 sign-up flows worth copying', '/guides/signup-flows-worth-copying/'], ['Cut fields, not steps', '/guides/cut-fields-not-steps/']],
  },
  {
    route: '/guides/ab-test-sign-up/', kind: 'guide', slug: 'ab-test-sign-up', topic: 'signup', topicLabel: 'Sign-up & forms', coverAlt: 'Illustration: two sign-up screens labelled A and B side by side with a question mark above them.',
    takeaways: [
      'To trust a 15% lift on a 2% conversion rate, a standard test needs about 36,700 visitors per version.',
      'A test tells you who won, not why people were quitting.',
      'Watch 5 people first, fix what you saw, then test if your traffic allows it.',
    ], crumb: ['Guides', '/guides/'], name: 'Don\'t A/B test your sign-up yet',
    title: 'Should You A/B Test Your Sign-up? Not Yet | Sebs UX Studio',
    description: 'At 2% conversion, proving a 15% lift needs about 36,700 visitors per version. Watch 5 people first to learn why users quit, then test.',
    eyebrow: 'Guide · Testing',
    h1: 'Don\'t A/B test your sign-up yet',
    published: '2026-11-17',
    blocks: [
      { type: 'prose', html: `<p>Your sign-up converts 2% of visitors. You've redesigned a screen and want to A/B test it.</p><p>Before you do, check how many visitors you'll need.</p>` },
      { type: 'prose', title: 'The number most early teams don\'t have', html: `<p>To trust a 15% lift on a 2% conversion rate (2% → 2.3%), a standard test needs about <strong>36,700 visitors per version</strong>. That's roughly 73,000 visitors for one test.</p><p><em>How I got this: a two-sided sample-size calculation at 95% confidence and 80% power.</em></p><div class="cp-tbl cp-tbl-fit" tabindex="0" role="region" aria-label="The number most early teams don't have (scrolls sideways on small screens)"><table><thead><tr><th>Your conversion</th><th>Lift you want to detect</th><th>Visitors per version</th></tr></thead><tbody><tr><td>2%</td><td>15%</td><td>~36,700</td></tr><tr><td>2%</td><td>10%</td><td>~80,700</td></tr><tr><td>5%</td><td>15%</td><td>~14,200</td></tr></tbody></table></div><p>Most early SaaS and fintech teams wait months to reach that. Many stop the test early, and early results are often wrong.</p>` },
      { type: 'prose', title: 'A test tells you who won, not why', html: `<p>Even when the test finishes, you learn which version won. You don't learn why people were quitting. So the next idea is another guess.</p>` },
      { type: 'prose', title: 'Watch 5 people first', html: `<p>Before you test, watch 5 people try your sign-up while they think out loud. In one afternoon you'll see where they hesitate, what they misread, and where they give up.</p><p>Five people won't measure a problem. They'll show you which problem to work on, so the change you finally test is the right one.</p>` },
      { type: 'prose', title: 'When A/B testing makes sense', html: `<ul><li>You have enough traffic for the lift you care about (use the table above).</li><li>You already know <strong>why</strong> people quit at that step.</li><li>You're choosing between two good options, not looking for the problem.</li></ul>` },
      { type: 'prose', title: 'The order that works', html: `<ol><li><strong>Find the step</strong> with the biggest drop in your funnel.</li><li><strong>Watch 5 people</strong> go through it.</li><li><strong>Fix</strong> what you saw.</li><li><strong>Then test</strong>, if your traffic allows it.</li></ol><p>This is step 2 of the <a href="/guides/drop-off-method/">Drop-off Method</a>: prove the why before you change anything.</p><p>Want an outside look at your sign-up? <a href="/start/" data-ba="guide_body">Book an audit</a>.</p>` },
    ],
    related: [['The Drop-off Method: find it, prove it, fix it', '/guides/drop-off-method/'], ['Cut fields, not steps', '/guides/cut-fields-not-steps/']],
  },
  {
    route: '/guides/cut-fields-not-steps/', kind: 'guide', slug: 'cut-fields-not-steps', topic: 'signup', topicLabel: 'Sign-up & forms', coverAlt: 'Illustration: a sign-up form with two fields crossed out.',
    takeaways: [
      'Merging screens doesn\'t make a sign-up shorter: the number of fields matters more than the number of steps.',
      'Cut first: split name fields, optional fields shown by default, anything you can prefill and anything you can ask later.',
      'For each field decide Now, Later or Never. Move “Later” to after the first win and delete “Never”.',
    ], crumb: ['Guides', '/guides/'], name: 'Cut fields, not steps',
    title: 'Shorter Sign-up Forms: Cut Fields, Not Steps | Sebs UX Studio',
    description: 'Merging screens doesn\'t make a sign-up shorter. Baymard\'s research shows the number of fields matters more than the number of steps. What to cut first.',
    eyebrow: 'Guide · Forms',
    h1: 'Cut fields, not steps',
    published: '2026-11-17',
    blocks: [
      { type: 'prose', html: `<p>When a sign-up feels long, the usual fix is to merge screens. Fourteen fields on five screens become fourteen fields on two.</p><p>It looks shorter. It isn't.</p>` },
      { type: 'prose', title: 'Fields matter more than steps', html: `<p>Baymard Institute studies checkout forms at scale. Their research found that the number of form fields affects completion more than the number of steps. The average checkout they reviewed had <strong>11.3 fields</strong>, while most could work with about <strong>8</strong>.</p><p>Sign-up works the same way. Every field is something people have to read, think about and type. Squeezing them onto fewer screens makes each screen heavier.</p>` },
      { type: 'prose', title: 'What to cut first', html: `<p><strong>1. Split name fields.</strong> In Baymard's testing, 42% of users typed their full name into a "First name" field. One "Full name" field avoids the problem.</p><p><strong>2. Optional fields shown by default.</strong> "Address line 2", "Company website", "How did you hear about us?" Hide them behind a link, or remove them.</p><p><strong>3. Anything you can prefill.</strong> Country from location, company from email domain, time zone from the browser.</p><p><strong>4. Anything you can ask later.</strong> Role, team size and phone number are rarely needed before someone sees value. Ask when the answer changes what they see.</p>` },
      { type: 'prose', title: 'A quick test for every field', html: `<p>For each field in your sign-up, write when you actually need it:</p><ul><li><strong>Now</strong>: you can't create the account without it.</li><li><strong>Later</strong>: you need it, but not before the first win.</li><li><strong>Never</strong>: nobody uses it.</li></ul><p>Keep "Now". Move "Later" to after the first useful screen. Delete "Never". Our <a href="/guides/saas-onboarding-checklist/">SaaS onboarding checklist</a> covers sign-up, setup and the first win.</p>` },
      { type: 'prose', title: 'When more steps are fine', html: `<p>Splitting a long form into short, clear steps can help, as long as each step has a few fields and people can see how many steps are left. Steps aren't the enemy. Unneeded fields are.</p><p>Want me to count the fields in your sign-up and tell you what to cut? <a href="/start/" data-ba="guide_body">Book an audit</a>.</p>` },
      { type: 'links', title: 'Sources', items: [
        ['Baymard Institute, checkout form fields research', 'https://baymard.com/blog/checkout-flow-average-form-fields'],
      ] },
    ],
    related: [['10 sign-up flows worth copying', '/guides/signup-flows-worth-copying/'], ['The Drop-off Method: find it, prove it, fix it', '/guides/drop-off-method/']],
  },
  {
    route: '/guides/error-messages/', kind: 'guide', slug: 'error-messages', topic: 'signup', topicLabel: 'Sign-up & forms', coverAlt: 'Illustration: an error message with a warning sign and a button showing the next step.',
    takeaways: [
      'Funny error messages fail people at their worst moment. Save the personality for your 404 page or an empty state.',
      'Every error needs two things: what happened and what to do now.',
      'Use plain words, give one next step, keep what they entered, and never blame the user.',
    ], crumb: ['Guides', '/guides/'], name: 'How to write error messages: what happened + what to do now',
    title: 'How to Write Error Messages Users Understand | Sebs UX Studio',
    description: 'Funny error messages fail people at their worst moment. Use one formula: what happened, plus what to do now. Examples you can copy.',
    eyebrow: 'Guide · Writing',
    h1: 'How to write error messages: what happened + what to do now',
    published: '2026-11-17',
    blocks: [
      { type: 'prose', html: `<p>It's 11pm. Someone has spent 20 minutes on a form. They press Save and see:</p><blockquote><p>"Oops! Our hamsters fell off the wheel."</p></blockquote><p>Is their work gone? They don't know. That's the problem.</p>` },
      { type: 'prose', title: 'Why jokes fail in errors', html: `<p>When something breaks, people are already annoyed. A joke doesn't help them fix it. Google's technical writing guide advises against humorous error messages, and jokes go stale fast when people see the same error again and again.</p><p>Save the personality for your 404 page or an empty state.</p>` },
      { type: 'prose', title: 'The formula', html: `<p>Every error message needs two things:</p><p><strong>What happened + what to do now.</strong></p><div class="cp-tbl cp-tbl-fit" tabindex="0" role="region" aria-label="The formula (scrolls sideways on small screens)"><table><thead><tr><th>Instead of</th><th>Write</th></tr></thead><tbody><tr><td>Something went wrong.</td><td>We couldn't save your changes. Your connection dropped. Your work is still here. Try saving again.</td></tr><tr><td>Invalid input.</td><td>Enter a date in this format: DD/MM/YYYY.</td></tr><tr><td>Upload failed.</td><td>This file is over 10 MB. Upload a smaller file, or a photo instead of a scan.</td></tr><tr><td>Verification failed.</td><td>We couldn't read your ID. Try again in brighter light, with all four corners showing.</td></tr></tbody></table></div>` },
      { type: 'prose', title: 'Four rules', html: `<ol><li><strong>Say what happened in plain words.</strong> No codes on their own, no "invalid".</li><li><strong>Give one next step.</strong> A button that does it is better than a sentence that explains it.</li><li><strong>Keep what they entered.</strong> Never clear a form because one field was wrong.</li><li><strong>Never blame the user.</strong> "We couldn't read your ID", not "You uploaded a bad photo".</li></ol>` },
      { type: 'prose', title: 'Where errors cost the most', html: `<p>In sign-up and ID checks, an unclear error is often the moment people leave. They try once more, see the same message, and close the tab. You only see it as a drop in your funnel.</p><p>If your developers write the error messages, give them the formula. It fits in one line of your design system.</p><p>Want me to review the error messages in your sign-up? <a href="/start/" data-ba="guide_body">Book an audit</a>.</p>` },
      { type: 'links', title: 'Sources', items: [
        ['Google Technical Writing, Error messages: set the right tone', 'https://developers.google.com/tech-writing/error-messages/set-tone'],
      ] },
    ],
    related: [['AI should feel accountable, not magical', '/guides/accountability-check/'], ['The Drop-off Method: find it, prove it, fix it', '/guides/drop-off-method/']],
  },
  {
    route: '/guides/accountability-check/', kind: 'guide', slug: 'accountability-check', topic: 'ai', topicLabel: 'AI products', coverAlt: 'Illustration: an AI chat bubble next to a result card with three ticked items and an undo arrow.',
    takeaways: [
      'Before an AI feature ships, ask: can the user tell when it\'s wrong?',
      'Check every AI result for four things: why, how sure, a fix and an undo.',
      'Explain what changes the decision, not every detail, and put the reason next to the result.',
    ], crumb: ['Guides', '/guides/'], name: 'AI should feel accountable, not magical',
    title: 'AI UX: The Accountability Check | Sebs UX Studio',
    description: 'AI features should feel accountable, not magical. Check every AI result for 4 things: why, how sure, a fix, and an undo.',
    eyebrow: 'Guide · AI',
    h1: 'AI should feel accountable, not magical',
    published: '2026-11-17',
    blocks: [
      { type: 'prose', html: `<p>Your AI feature says "Done! Everything's sorted." Your user has no idea what it did, or whether it's right.</p><p>That's where trust breaks. Not when the AI gets something wrong, but when it's wrong and gives people no way to tell.</p>` },
      { type: 'prose', title: 'One test before an AI feature ships', html: `<p><strong>Can the user tell when it's wrong?</strong></p><p>Most can't. The feature presents its answer with confidence, and people have to take it on faith. The risk is the same: when AI presents outputs confidently, people may trust them more than they should.</p>` },
      { type: 'prose', title: 'The Accountability Check', html: `<p>I check every AI result for four things.</p><p><strong>1. Why.</strong> Show what the answer is based on. "Based on how you sorted similar expenses last month."</p><p><strong>2. How sure.</strong> Say it in plain words, not a percentage. "12 sorted. 2 need a check." Google's People + AI Guidebook warns that numeric confidence can mislead people who don't read probabilities well.</p><p><strong>3. A fix.</strong> One tap to correct the result. Corrections also tell the system what it got wrong.</p><p><strong>4. An undo.</strong> A clear way back to doing it yourself. When an AI fails, the easiest path is often to let the person take over.</p>` },
      { type: 'prose', title: 'Magical vs accountable', html: `<div class="cp-tbl cp-tbl-fit" tabindex="0" role="region" aria-label="Magical vs accountable (scrolls sideways on small screens)"><table><thead><tr><th>Magical</th><th>Accountable</th></tr></thead><tbody><tr><td>"Done! Everything's sorted."</td><td>"12 sorted. 2 need a check."</td></tr><tr><td>No reason given</td><td>"Based on how you sorted them last month."</td></tr><tr><td>One button: "Looks great"</td><td>"Review the 2", plus Undo</td></tr></tbody></table></div><p><em>Illustrative example, not a real product.</em></p>` },
      { type: 'prose', title: 'Don\'t explain everything', html: `<p>Explain what changes the decision, not every detail. Long explanations get skipped, and so does the disclaimer at the bottom. Put the reason next to the result, where people already look.</p>` },
      { type: 'prose', title: 'Why it matters for growth', html: `<p>An accurate AI feature is still wrong some of the time. If people can't spot those times, one bad result costs you their trust in all the others. Magic gets a demo. Accountability gets a second use.</p><p>Building an AI feature? <a href="/start/" data-ba="guide_body">Book an audit</a> and I'll run the Accountability Check on it.</p>` },
      { type: 'links', title: 'Sources', items: [
        ['Google PAIR, People + AI Guidebook, Explainability + Trust', 'https://pair.withgoogle.com/chapter/explainability-trust/'],
        ['Google PAIR, Errors + Graceful Failure', 'https://pair.withgoogle.com/chapter/errors-failing/'],
      ] },
    ],
    related: [['How to write error messages: what happened + what to do now', '/guides/error-messages/'], ['The Drop-off Method: find it, prove it, fix it', '/guides/drop-off-method/'], ['How to explain an AI rejection to users', '/guides/explain-ai-rejections/']],
  },
  {
    route: '/guides/signup-flows-worth-copying/', kind: 'guide', slug: 'signup-flows-worth-copying', topic: 'signup', topicLabel: 'Sign-up & forms', coverAlt: 'Illustration: three sign-up screens fanned out, the middle one ticked and one starred.',
    takeaways: [
      'Ten products each get one thing right, from value before the account (Duolingo) to value in minutes (Loom).',
      'Each comes with one fix you can apply, for example cutting sign-up to one field and asking the rest later.',
      'First check: list every field and step before the first useful screen, and move anything you only need “later” to after the first win.',
    ], crumb: ['Guides', '/guides/'], name: '10 sign-up flows worth copying',
    title: '10 Best Sign-up Flows Worth Copying | Sebs UX Studio',
    description: 'Duolingo, Calendly, Stripe, Wise, Monzo, Slack, Notion, Airtable, Figma and Loom: what each sign-up gets right, and the fix you can apply to your product.',
    eyebrow: 'Guide · Examples',
    h1: '10 best sign-up flows worth copying',
    updated: '2026-12-01',
    published: '2026-11-17',
    blocks: [
      { type: 'prose', html: `<p>A new user opens your sign-up. Before they see one useful screen, you ask for their company size, phone number and role.</p><p>Most of them never reach your product. Not because it's bad, but because you asked too early.</p><p>The first check in every sign-up audit I run:</p><ol><li>List every field and step before the first useful screen.</li><li>Next to each one, write when you actually need it.</li><li>Move everything marked "later" to after the first win.</li></ol><p>The products below already work this way. Each gets one thing right, and each gives you one fix. For the 30 days after sign-up, use the <a href="/guides/saas-onboarding-checklist/">30-day SaaS onboarding checklist</a>.</p>` },
      { type: 'prose', title: '1. Duolingo: value before the account', html: `<p>You finish a first lesson before it asks you to make an account.<br><strong>Fix:</strong> show value first. Ask for the account after the first win.</p>` },
      { type: 'prose', title: '2. Calendly: one field to start', html: `<p>Just an email, or one tap with Google, which also connects your calendar.<br><strong>Fix:</strong> cut sign-up to one field. Ask the rest later, when it's needed.</p>` },
      { type: 'prose', title: '3. Stripe: use it before you verify', html: `<p>You can test everything in a sandbox. Business checks come only when you go live.<br><strong>Fix:</strong> delay heavy checks until the moment they're actually needed.</p>` },
      { type: 'prose', title: '4. Wise: says why it asks', html: `<p>"We may need to ask for proof of this address." No surprise later.<br><strong>Fix:</strong> under every sensitive field, add one line on why you need it.</p>` },
      { type: 'prose', title: '5. Monzo: explains ID checks plainly', html: `<p>The video selfie is to check it's really you, and used for nothing else.<br><strong>Fix:</strong> say what you'll do with personal data, and what you won't.</p>` },
      { type: 'prose', title: '6. Slack: no password to forget', html: `<p>You can sign in with a code sent to your email.<br><strong>Fix:</strong> offer passwordless or Google sign-in. Fewer resets, fewer drop-offs.</p>` },
      { type: 'prose', title: '7. Notion: one question, then it adapts', html: `<p>It asks what you'll use it for and sets up the workspace to match.<br><strong>Fix:</strong> ask one question at sign-up, and use the answer on the first screen.</p>` },
      { type: 'prose', title: '8. Airtable: no blank first screen', html: `<p>Describe what you need and it builds a starting base with your fields.<br><strong>Fix:</strong> never land new users on an empty page. Give them a starting point.</p>` },
      { type: 'prose', title: '9. Figma: the example is already there', html: `<p>"Figma Basics" files are waiting in your workspace on first login.<br><strong>Fix:</strong> teach with a real example file, not a product tour.</p>` },
      { type: 'prose', title: '10. Loom: value in minutes', html: `<p>Built so you start recording in minutes and share in a few clicks.<br><strong>Fix:</strong> time your sign-up to first value. Cut every step that isn't needed.</p>` },
      { type: 'prose', title: 'Which one first?', html: `<p>Start with the fix that matches your biggest drop. If people leave before the first screen, start with Duolingo and Calendly. If they leave at ID checks, start with Wise and Monzo. If they sign up and never come back, start with Notion, Airtable and Figma.</p><p>Not sure where your biggest drop is? <a href="/start/" data-ba="guide_body">Book an audit</a> or ask for a free 3-point teardown.</p><p><em>Flows reviewed in November 2026. Products change their sign-ups often.</em></p>` },
      { type: 'links', title: 'Sources', items: [
        ['Stripe, activate your account', 'https://docs.stripe.com/get-started/account/activate'],
        ['Slack Help Center, sign in with a confirmation code', 'https://slack.com/help/articles/212681477'],
        ['Monzo, why we ask for a video', 'https://monzo.com/help/opening-an-account/why-we-ask-for-a-video-when-you-open-a-monzo-account'],
        ['Supademo, Figma onboarding', 'https://supademo.com/content/plg-onboarding-gallery/figma'],
        ['Atlassian, getting started in Loom', 'https://www.atlassian.com/software/loom/resources/guides/steps-to-get-started-in-loom'],
      ] },
    ],
    related: [['Cut fields, not steps', '/guides/cut-fields-not-steps/'], ['Calendly gets onboarding right. Except one wall.', '/guides/calendly-onboarding-teardown/'], ['Wise gets sign-up right. Then the progress bar vanishes.', '/guides/wise-signup-teardown/']],
  },
  {
    route: '/guides/calendly-onboarding-teardown/', kind: 'guide', slug: 'calendly-onboarding-teardown', topic: 'teardowns', topicLabel: 'Teardowns', coverAlt: 'Illustration: an email envelope next to a brick wall.',
    takeaways: [
      'Calendly\'s sign-up takes 9 steps to reach the dashboard, and most of it works: one field to start, smart defaults, and something ready on arrival.',
      'The wall is steps 3 and 4: leaving the product to confirm your email, then logging in again.',
      'The fix (a concept, not Calendly\'s design): send the confirmation link but let people keep going.',
    ], crumb: ['Guides', '/guides/'], name: 'Calendly gets onboarding right. Except one wall.',
    title: 'Calendly Onboarding Teardown: One Key Friction | Sebs UX Studio',
    description: 'A screen-by-screen review of Calendly\'s sign-up: one field to start, smart defaults, a ready meeting link, and the email step that sends new users out of the product.',
    eyebrow: 'Teardown',
    h1: 'Calendly gets onboarding right. Except one wall.',
    published: '2026-11-17',
    blocks: [
      { type: 'prose', html: `<p>I reviewed Calendly's sign-up screen by screen, from the first click to a link you can share. It takes 9 steps to reach the dashboard.</p><div class="cp-tbl cp-tbl-fit" tabindex="0" role="region" aria-label="Table (scrolls sideways on small screens)"><table><thead><tr><th>Step</th><th>Screen</th></tr></thead><tbody><tr><td>1</td><td>Email</td></tr><tr><td>2</td><td>Name + password</td></tr><tr><td>3</td><td>Check inbox</td></tr><tr><td>4</td><td>Log in again</td></tr><tr><td>5</td><td>Scheduling URL</td></tr><tr><td>6</td><td>Connect calendar</td></tr><tr><td>7</td><td>Available hours</td></tr><tr><td>8</td><td>Role</td></tr><tr><td>9</td><td>Dashboard (first value)</td></tr></tbody></table></div><p>Most of it is excellent. Two steps are not.</p>` },
      { type: 'prose', title: 'What works', html: `<p><strong>One field to start.</strong> Email is the only field. Type a Gmail address and Calendly offers Google sign-up, which also connects your calendar.</p><p><strong>Smart defaults you can skip.</strong> Available hours are pre-filled (9 to 5, Monday to Friday), and most setup screens offer "Set up later".</p><p><strong>Something ready on arrival.</strong> A 30-minute meeting type already exists on the dashboard, with Copy link and Share. You have something useful in seconds. (One small miss: the checklist still asks you to "Create an event type".)</p>` },
      { type: 'prose', title: 'The wall: steps 3 and 4', html: `<p>Right after you set a password, you leave the product to confirm your email in your inbox, then come back and log in again.</p><p>That's two steps outside the product before any value. Each one is a place to give up: the email lands late, goes to spam, or the person gets distracted in their inbox.</p>` },
      { type: 'prose', title: 'The fix', html: `<p>Send the confirmation link, but let people keep going. Show a quiet notice like "We sent a link to jane@company.com. Confirm it anytime today." and confirm the email in the background.</p><p>People reach their first meeting link first. The check still happens, just not as a wall.</p>` },
      { type: 'prose', title: 'What to take from it', html: `<ol><li>One field to start, and offer Google sign-up.</li><li>Pre-fill setup, and let people skip it.</li><li>Give them something ready to use.</li><li>Verify email in the background, not as a wall.</li></ol><p>To check your own product, use our <a href="/guides/saas-onboarding-checklist/">SaaS onboarding checklist</a>.</p><p><em>Flow reviewed in November 2026 from a recorded sign-up; Calendly may have changed it since. The fix is a concept, not Calendly's design.</em></p><p>Want the same teardown for your sign-up? <a href="/start/" data-ba="guide_body">Ask for a free 3-point teardown</a>.</p>` },
    ],
    related: [['10 sign-up flows worth copying', '/guides/signup-flows-worth-copying/'], ['Wise gets sign-up right. Then the progress bar vanishes.', '/guides/wise-signup-teardown/'], ['The Drop-off Method: find it, prove it, fix it', '/guides/drop-off-method/']],
  },
  {
    route: '/guides/wise-signup-teardown/', kind: 'guide', slug: 'wise-signup-teardown', topic: 'teardowns', topicLabel: 'Teardowns', coverAlt: 'Illustration: a sign-up form with a progress bar that fades out and a question mark.',
    takeaways: [
      'A long sign-up isn\'t what loses people. Not knowing how long it is does.',
      'Wise gets a lot right: one field to start, reasons for sensitive questions, and a home screen with a next step.',
      'The progress bar vanishes for the last 5 screens. The fix (a concept) is to keep it to the end and show the time left.',
    ], crumb: ['Guides', '/guides/'], name: 'Wise gets sign-up right. Then the progress bar vanishes.',
    title: 'Wise Sign-up Teardown: Where the Progress Bar Goes | Sebs UX Studio',
    description: 'Wise\'s personal sign-up gets a lot right: one field, clear reasons for sensitive questions, a useful home. Then the progress bar disappears for 5 screens.',
    eyebrow: 'Teardown',
    h1: 'Wise gets sign-up right. Then the progress bar vanishes.',
    published: '2026-11-17',
    blocks: [
      { type: 'prose', html: `<p>A long sign-up isn't what loses people. Not knowing how long it is does.</p><p>Fintech sign-ups have to be long: identity, address and occupation checks are required. So the question isn't how to remove steps. It's how to keep people moving through them. Here is how I'd judge Wise's personal sign-up on the web.</p>` },
      { type: 'prose', title: '1. Count what a new user sees', html: `<ul><li>First screen: "First, enter your email address", with Google, Facebook and Apple sign-up.</li><li>"Check your email", then "Email confirmed".</li><li>Account type, with a progress bar: Account type · Country · 2FA · Password.</li><li>Then the bar disappears, and 5 more screens follow: your details (country, legal name, date of birth), your address (search, manual entry, confirm) and your occupation.</li></ul>` },
      { type: 'prose', title: '2. Keep what already works', html: `<p><strong>One field to start</strong>, or one tap with Google or Apple.</p><p><strong>It says why it asks.</strong> On the address screen: "We may need to ask for proof of this address." People know what's coming, so it doesn't feel like a surprise later.</p><p><strong>Home gives you a next step.</strong> "Welcome to Wise" offers three clear actions: add a currency, spend and withdraw abroad, or get account details to get paid.</p>` },
      { type: 'prose', title: '3. Find where people lose their place', html: `<p>When the progress bar vanishes, nobody can answer the question every new user has: how much longer? The last 5 screens feel longer than they are, and that's where people put it off "for later".</p>` },
      { type: 'prose', title: '4. Fix that moment, and only that', html: `<p>Keep the progress bar to the end, and show the time left:</p><blockquote><p>Step 2 of 4 · About 2 minutes left</p></blockquote><p>The regulatory steps stay exactly as they are. People just know where they are.</p>` },
      { type: 'prose', title: 'Why this matters', html: `<p>That's the difference between a redesign and an audit. You keep what converts and fix the step that doesn't.</p><p><em>Flow reviewed in November 2026 from a recorded web sign-up; Wise may have changed it since. The fix is a concept, not Wise's design.</em></p><p>Want this for your sign-up? <a href="/start/" data-ba="guide_body">Ask for a free 3-point teardown</a>.</p>` },
    ],
    related: [['Calendly gets onboarding right. Except one wall.', '/guides/calendly-onboarding-teardown/'], ['10 sign-up flows worth copying', '/guides/signup-flows-worth-copying/'], ['The Drop-off Method: find it, prove it, fix it', '/guides/drop-off-method/']],
  },
  {
    route: '/guides/ux-audit-checklist-b2b-saas/', kind: 'guide', slug: 'ux-audit-checklist-b2b-saas', topic: 'audits', topicLabel: 'UX audits', coverAlt: 'Illustration: a clipboard checklist with three ticked items and a pencil.',
    takeaways: [
      'Before you start, gather 4 things: a test account, your numbers, one goal and your limits.',
      'Then work through 30 checks across your homepage, pricing, sign-up, onboarding and errors.',
      'Rank what you find by how much it hurts and how long the fix is, and start with big problems that are fast to fix.',
    ], crumb: ['Guides', '/guides/'], name: 'B2B SaaS website UX audit checklist',
    title: 'B2B SaaS Website UX Audit Checklist: 30 Checks | Sebs UX Studio',
    description: 'A B2B SaaS website UX audit checklist: 30 checks across your homepage, pricing, sign-up, onboarding and errors, plus the 4 things to gather before you start.',
    dek: 'A B2B SaaS website UX audit checklist is a list of checks you run across your homepage, pricing, sign-up, onboarding and errors to find where visitors get stuck. This one has 30 checks and takes about an hour. Start by gathering 4 things: a test account, your numbers, one goal and your limits.',
    eyebrow: 'Guide · Checklist',
    h1: 'B2B SaaS website UX audit checklist',
    updated: '2026-12-01',
    published: '2026-11-27',
    blocks: [
      { type: 'prose', html: `<p>Most UX audit checklists start with screens. This one starts before the screens, because a checklist without a goal turns into a list of opinions.</p><p>Use it on your own B2B SaaS website and product. It takes about an hour. You'll end with a short list of problems, ranked by how much they cost you.</p>` },
      { type: 'prose', title: 'Before you start: gather 4 things', html: `<ol><li><strong>A test account.</strong> Sign up from the live site, as a new user would. Don't use your admin account.</li><li><strong>Your numbers.</strong> How many people start sign-up, and how many finish each step. No analytics? Watch 5 real people try it instead.</li><li><strong>One goal.</strong> One sentence: what does a good new user do in their first week? Every check below is judged against it.</li><li><strong>Your limits.</strong> What can't change: legal rules, verification checks, your tech stack. A fix your team can't build is no fix.</li></ol><figure class="cp-inline"><img src="/assets/guides/ux-audit-checklist-goal-limits.webp" width="900" height="1126" loading="lazy" decoding="async" alt="The goal and limits: so every fix points at one goal."></figure>` },
      { type: 'check', title: '1. Homepage and message (6 checks)', items: [
        `In 5 seconds, can a new visitor say what the product does and who it's for?`,
        `Does the headline describe the customer's problem, not your features?`,
        `Is there one main call to action, repeated, not three that compete?`,
        `Does the page match the ad, post or email that brought people here?`,
        `Is there proof near the top: a client logo, a number or a short quote you can stand behind?`,
        `Is there a smaller first step than "Book a demo" for people who aren't ready?`,
      ] },
      { type: 'check', title: '2. Pricing page (5 checks)', items: [
        `Can people find the price without talking to sales? If not, say why.`,
        `Is it clear which plan fits which team?`,
        `Are limits (seats, usage, features) written in plain words?`,
        `Does each plan have one clear next step?`,
        `Do the questions buyers ask on sales calls have answers on the page?`,
      ] },
      { type: 'check', title: '3. Sign-up (7 checks)', items: [
        `Count every field before the first useful screen. Does each one need to be there now?`,
        `Can people sign up with Google or Microsoft, if your buyers use them at work?`,
        `Is the password rule shown before people type, not after they fail?`,
        `Does email verification block people before they see any value? Could it wait?`,
        `Is the progress clear: how many steps, and which one they're on?`,
        `Does going back keep what people typed?`,
        `Does it work at 375px wide on a phone?`,
      ] },
      { type: 'check', title: '4. Onboarding and first win (6 checks)', items: [
        `What is the first win, the moment the product is useful? Can a new user reach it in one session?`,
        `Is setup separated from value, or do people configure everything before seeing anything?`,
        `Is there sample data or a template, so the first screen isn't empty?`,
        `Does a product tour force people through it, or can they skip and come back?`,
        `Are empty states telling people what to do next?`,
        `If someone stops halfway, does anything bring them back (an email, a reminder)?`,
      ] },
      { type: 'check', title: '5. Errors and trust (6 checks)', items: [
        `Does every error say what went wrong and what to do next?`,
        `Do errors keep what the user already entered?`,
        `When a check fails (payment, verification, import), is there another route?`,
        `Is there a way to reach a person when stuck?`,
        `Are security and data-use notes short and placed where people hesitate?`,
        `Are loading and waiting states clear about how long it takes?`,
      ] },
      { type: 'prose', title: 'How to rank what you find', html: `<p>You'll find more problems than one sprint can fix. Score each one on two questions:</p><ol><li><strong>How much does it hurt?</strong> How many people hit it, and how many of them quit there.</li><li><strong>How long is the fix?</strong> Ask your developer: hours, days or weeks.</li></ol><p>Then put each issue on a simple grid.</p><figure class="cp-inline"><img src="/assets/guides/ux-audit-fix-first-grid.webp" width="900" height="1126" loading="lazy" decoding="async" alt="The Fix-First Grid: fix now, plan it, batch it, skip it."></figure><p>Start with the problems that hurt a lot and are fast to fix. The full redesign can wait.</p>` },
      { type: 'prose', title: 'What this checklist can\'t tell you', html: `<p>A checklist finds common problems. It doesn't tell you <strong>which step</strong> loses the most people, or <strong>why</strong>. For that, you need your funnel numbers and real people using the product. That's the difference between a checklist and an audit.</p><p>If you want that done for you, a <a href="/guides/what-is-a-ux-audit/">UX audit</a> maps your flow, finds the step where users quit, and ranks the fixes. Every <a href="/services/ux-audit/">Sebs UX Studio audit</a> starts with the same 4 things listed above.</p><p><a href="/guides/ux-audit-report-example/">See a full sample UX audit report</a></p>` },
    ],
    related: [['What is a UX audit? What you get, an example and the cost', '/guides/what-is-a-ux-audit/'], ['SaaS onboarding checklist: 12 checks for the first week', '/guides/saas-onboarding-checklist/'], ['The Drop-off Method: find it, prove it, fix it', '/guides/drop-off-method/'], ['Sign-up flow drop-off analysis: find where users quit', '/guides/signup-drop-off-analysis/']],
  },
  {
    route: '/guides/what-is-a-ux-audit/', kind: 'guide', slug: 'what-is-a-ux-audit', topic: 'audits', topicLabel: 'UX audits', coverAlt: 'Illustration: a web page with three numbered issues and a magnifying glass.',
    takeaways: [
      'A UX audit is a structured review that finds where people struggle or quit, explains why, and ranks the fixes by impact.',
      'Every issue is scored on how much it hurts and how long the fix is, then placed on a grid: fix now, plan it, batch it or skip it.',
      'It takes about 5 days and is a fixed fee of $990–$2,500, quoted within 24 hours of a free 20-minute call.',
    ], crumb: ['Guides', '/guides/'], name: 'What is a UX audit? What you get, an example and the cost',
    title: 'What Is a UX Audit? Deliverables, Example and Cost | Sebs UX Studio',
    description: 'What a UX audit is, what you get (with an example report), how fixes are ranked, how long it takes and what it costs, in plain answers.',
    dek: 'A UX audit is a structured review of your product that finds where users struggle or quit, explains why with evidence, and ranks the fixes by impact and effort. A typical UX audit takes about <a href="/services/ux-audit/">5 days and costs $990–$2,500</a>. You get annotated screens, a drop-off map and a prioritized fix list.',
    eyebrow: 'Guide · UX audit',
    h1: 'What is a UX audit? What you get, an example and the cost',
    updated: '2026-12-19',
    published: '2026-11-27',
    blocks: [
      { type: 'prose', html: `<p>A UX audit is a structured review of your product that finds where people struggle or quit, explains why, and ranks the fixes by impact.</p><p>It is not a redesign. It tells you <strong>what</strong> to fix and <strong>in what order</strong>, so the redesign (if you need one) goes to the right place.</p><p>If you want someone to run one for your product, see our <a href="/services/ux-audit/">UX audit services</a>.</p>` },
      { type: 'prose', title: 'When a UX audit is worth it', html: `<ul><li>Sign-ups are coming in, but few people reach the first useful moment.</li><li>Your team disagrees about what to fix, and every meeting ends in opinions.</li><li>You're about to redesign and want to know which screens actually matter.</li><li>You built fast (or with AI tools) and the product works, but feels unclear.</li></ul><p>When it isn't worth it: if almost nobody reaches your product yet. Then the problem is traffic or positioning, not UX. A good audit tells you that up front.</p>` },
      { type: 'prose', title: 'What we ask for before we start', html: `<ol><li>A test account and the live sign-up link.</li><li>Your numbers: how many people start and finish each step.</li><li>One goal: what a good new user does in week one.</li><li>Your limits: legal rules, verification checks, tech stack.</li></ol><p>No analytics is fine. We say so, and test with real users instead. The full list is in our <a href="/guides/ux-audit-checklist-b2b-saas/">B2B SaaS UX audit checklist</a>.</p>` },
      { type: 'prose', title: 'What a UX audit includes', html: `<div class="cp-tbl cp-tbl-fit" tabindex="0" role="region" aria-label="What a UX audit includes (scrolls sideways on small screens)"><table><thead><tr><th>Part</th><th>What it is</th><th>What you get</th></tr></thead><tbody><tr><td>Flow-by-flow review</td><td>Every screen from first visit to first win, as a new user</td><td>Annotated screens, each issue pinned</td></tr><tr><td>Drop-off map</td><td>Where people leave, from your numbers or user tests</td><td>The one step losing the most people</td></tr><tr><td>Ranked fix list</td><td>Each issue scored on impact and effort</td><td>What to fix now, plan, batch or skip</td></tr><tr><td>Walkthrough call</td><td>30 minutes with your team</td><td>Questions answered, next steps agreed</td></tr></tbody></table></div>` },
      { type: 'prose', title: 'An example of a UX audit finding', html: `<p>Here is what one finding looks like in a <a href="/guides/ux-audit-report-example/">UX audit report</a>. This is an illustrative <a href="/guides/ux-audit-report-example/">UX audit example</a>, not client data.</p><blockquote><p><strong>Issue 2 · Medium: "Import failed" gives no reason or next step.</strong><br><strong>Where:</strong> Set up your workspace, step 2.<br><strong>What people see:</strong> an error with one button, "Try again". No file format, no example.<br><strong>Why it matters:</strong> people who can't import their data never see the product working.<br><strong>Fix:</strong> say what failed ("This file has no email column"), link an example file, keep the upload so people don't start again.<br><strong>Effort:</strong> low. Copy change plus one example file.</p></blockquote><p>Every finding in a report follows the same shape: where, what people see, why it matters, the fix, and the effort.</p>` },
      { type: 'prose', title: 'How the fixes are ranked', html: `<p>An audit always finds more problems than one sprint can fix. So every issue gets two scores:</p><ol><li><strong>How much does it hurt?</strong> How many people hit it, and how many quit there.</li><li><strong>How long is the fix?</strong> Hours, days or weeks, checked with your developer.</li></ol><p>Then each issue goes on a grid. "Fix now" means it hurts a lot and is fast to fix. "Plan it" means it hurts but needs a sprint. "Batch it" is small polish. "Skip it" looks important but isn't.</p><p>This is the part most audits miss. A list of 40 problems with no order is hard to act on. A ranked list tells your team what to build on Monday.</p>` },
      { type: 'prose', title: 'How long a UX audit takes', html: `<p>About 5 days:</p><ul><li><strong>Day 1:</strong> a short call to understand your product, users and goal.</li><li><strong>Days 2–5:</strong> we map the flow, find the drop-off points, and rank the fixes.</li></ul><p>If you want the fixes designed, that's a separate redesign sprint (2–3 weeks).</p>` },
      { type: 'prose', title: 'UX audit price: what a UX audit costs', html: `<p>Our audits are a fixed fee of <strong>$990–$2,500</strong>, depending on how many flows we review. One flow (for example, sign-up to first win) is at the lower end. Sign-up, verification and onboarding together are at the higher end.</p><p>You get a quote within 24 hours of a free 20-minute call, so you know the price before we start.</p><p>See our <a href="/services/ux-audit/">UX audit services</a>.</p>` },
      { type: 'prose', title: 'When to get a SaaS onboarding UX audit', html: `<p>If users sign up but stall before their first useful result, bring one flow and one outcome you want to improve. Our <a href="/services/ux-audit/">five-day UX audit service</a> maps the flow, documents the friction, and ranks fixes your team can act on. <a href="/services/ux-audit/#price-h">See audit pricing and scope</a>.</p>` },
      { type: 'prose', title: 'How to choose a UX audit service', html: `<p>Ask any UX audit service these 4 questions:</p><ol><li><strong>What do you need from us before you start?</strong> If the answer is "nothing", they'll be guessing.</li><li><strong>How do you rank the problems?</strong> Look for impact and effort, not "high, medium, low" with no reason.</li><li><strong>Can I see an example report?</strong> You should see the shape of a finding before you pay.</li><li><strong>What happens after the report?</strong> A walkthrough with your team matters more than a PDF.</li></ol><p>Want one for your product? See <a href="/services/ux-audit/">UX audit services</a> or <a href="/start/" data-ba="guide_body">book your audit</a>.</p>` },
    ],
    related: [['KYC onboarding process: the steps and where users drop off', '/guides/kyc-onboarding-process/'], ['B2B SaaS website UX audit checklist', '/guides/ux-audit-checklist-b2b-saas/'], ['The Drop-off Method: find it, prove it, fix it', '/guides/drop-off-method/'], ['Sign-up flow drop-off analysis: find where users quit', '/guides/signup-drop-off-analysis/']],
  },
  {
    route: '/guides/signup-drop-off-analysis/', kind: 'guide', slug: 'signup-drop-off-analysis', topic: 'signup', topicLabel: 'Sign-up & forms', coverAlt: 'Illustration: a search speech bubble next to a brick wall with a padlock.',
    takeaways: [
      'List every step, count who reaches each one, and start with the step that loses the most people.',
      'Then look at that step: order, effort, clarity, errors and memory.',
      'In the Perplexity example the sign-in wall comes after the question. The fix keeps the same steps and changes the order: answer first, then ask people to sign in.',
    ], crumb: ['Guides', '/guides/'], name: 'Sign-up flow drop-off analysis: find where users quit',
    title: 'Sign-up Flow Drop-off Analysis: Find Where Users Quit | Sebs UX Studio',
    description: 'How to run a sign-up flow drop-off analysis in 3 steps, with a real worked example: Perplexity\'s first run, where a sign-in wall comes after the user\'s question.',
    eyebrow: 'Guide · Analysis',
    h1: 'Sign-up flow drop-off analysis: find where users quit',
    published: '2026-11-27',
    blocks: [
      { type: 'prose', html: `<p>A sign-up drop-off analysis answers one question: <strong>at which step do people give up, and why?</strong></p><p>Most teams skip the first half. They guess the step, then redesign it. Here is how to do it properly, with a real example at the end.</p>` },
      { type: 'prose', title: 'Step 1: List every step, in order', html: `<p>Write down every screen from the first click to the first useful moment. Include the ones that feel small: email verification, permission pop-ups, cookie banners, "choose a plan".</p><p>The first useful moment is the step where the product actually helps. For a search tool, it's seeing an answer. For a scheduling tool, it's sharing a booking link.</p>` },
      { type: 'prose', title: 'Step 2: Count who reaches each step', html: `<p>Use any analytics tool with a funnel report. For each step, note how many people reach it.</p><div class="cp-tbl cp-tbl-fit" tabindex="0" role="region" aria-label="Step 2: Count who reaches each step (scrolls sideways on small screens)"><table><thead><tr><th>Step</th><th>People who reach it (example)</th><th>Lost at this step</th></tr></thead><tbody><tr><td>Start sign-up</td><td>1,000</td><td></td></tr><tr><td>Create password</td><td>840</td><td>16%</td></tr><tr><td>Verify email</td><td>760</td><td>10%</td></tr><tr><td>Workspace details</td><td>410</td><td><strong>46%</strong></td></tr><tr><td>First project</td><td>360</td><td>12%</td></tr></tbody></table></div><p><em>Example numbers, not client data.</em></p><p>The step with the biggest loss is where you start. Here, it's "Workspace details". Everything else waits.</p><p>No analytics yet? Watch 5 real people try the flow. Note where each one hesitates, goes back or stops.</p>` },
      { type: 'prose', title: 'Step 3: Find the why at that step', html: `<p>Numbers tell you <strong>where</strong>. To find <strong>why</strong>, look at the step itself:</p><ul><li><strong>Order:</strong> does it ask for something before giving anything back?</li><li><strong>Effort:</strong> how many fields, decisions or uploads does it need?</li><li><strong>Clarity:</strong> do people know why you're asking and what happens next?</li><li><strong>Errors:</strong> when something fails, does the page say what to do?</li><li><strong>Memory:</strong> if people leave or go back, is their work still there?</li></ul><p>Then fix that one step, and agree how you'll measure it before anyone builds it. For the steps after sign-up, use the <a href="/guides/saas-onboarding-checklist/">SaaS onboarding checklist and templates</a>.</p>` },
      { type: 'prose', title: 'Worked example: Perplexity\'s first run', html: `<p>We ran Perplexity's first-time experience as a new user, logged out, on desktop, on 27 November 2026. Here is what we saw, step by step.</p><p><strong>Step 1: Home.</strong> The page promises "fast and accurate answers". A big, empty box invites you to type. Nothing says you'll need an account.</p><p><strong>Step 2: Press Enter.</strong> A sign-in wall appears: "Sign in to continue using Perplexity". The answer page loads behind it, out of reach.</p><figure class="cp-inline"><img src="/assets/guides/signup-drop-off-perplexity-wall.webp" width="900" height="1126" loading="lazy" decoding="async" alt="After pressing Enter, a sign-in wall covers the answer."></figure><p><strong>Step 3: Click "Back home".</strong> The typed question is gone. A second sign-in box covers part of the search box.</p><figure class="cp-inline"><img src="/assets/guides/signup-drop-off-perplexity-question-lost.webp" width="900" height="1126" loading="lazy" decoding="async" alt="After going back, the question is gone and a second sign-in box covers the search box."></figure><p>Products test different flows, so yours may see something different. The pattern is what matters.</p><h3>What the analysis says</h3><ul><li><strong>Where:</strong> between pressing Enter and seeing an answer. That's the step before the first useful moment.</li><li><strong>Why (order):</strong> the ask comes after the user's effort, but before any value.</li><li><strong>Why (memory):</strong> going back clears the question, so the next attempt starts from zero.</li></ul><h3>The fix</h3><p>Keep the same steps. Change the order.</p><figure class="cp-inline"><img src="/assets/guides/signup-drop-off-better-order.webp" width="900" height="1126" loading="lazy" decoding="async" alt="Same steps, better order: ask, answer, then sign in to save."></figure><ol><li><strong>Answer first, then ask.</strong> Show the first answer, then "Sign in to save this".</li><li><strong>If the wall must stay, keep the question.</strong> Hold it through sign-in and run it the moment the user is in. Then the email feels like a step toward the answer, not a reset.</li><li><strong>One ask at a time.</strong> Don't show a second sign-in box while the first is still on screen.</li></ol>` },
      { type: 'prose', title: 'The rule behind it', html: `<p>Ask for the account after the first win, not before. Once people have what they came for, they have a reason to sign in.</p><p>This is step 1 of the <a href="/guides/drop-off-method/">Drop-off Method</a>: find the step before you fix anything. If you want it done on your product, a <a href="/guides/what-is-a-ux-audit/">UX audit</a> maps your whole flow and ranks every fix.</p>` },
    ],
    related: [['The Drop-off Method: find it, prove it, fix it', '/guides/drop-off-method/'], ['B2B SaaS website UX audit checklist', '/guides/ux-audit-checklist-b2b-saas/'], ['What is a UX audit? What you get, an example and the cost', '/guides/what-is-a-ux-audit/']],
  },
  {
    route: '/guides/kyc-onboarding-process/', kind: 'guide', slug: 'kyc-onboarding-process', topic: 'kyc', topicLabel: 'KYC & identity', coverAlt: 'Cover: KYC onboarding, the steps where users quit. Four steps are shown: Details, ID capture, Liveness and Result.',
    takeaways: [
      'The process has four steps: details, ID capture, liveness check, result.',
      'Most drop-off is at ID capture and liveness, not at the start.',
      'Tell the user what each step needs before the camera or upload starts.',
    ], crumb: ['Guides', '/guides/'], name: 'KYC onboarding process: the steps and where users drop off',
    title: 'KYC Onboarding Process: The UX Steps That Lose Users | Sebs UX Studio',
    description: 'How the KYC onboarding process works step by step, where users drop off, and the UX fix for each step.',
    dek: 'KYC onboarding is the sequence a customer goes through to prove who they are: details, ID document, selfie or liveness check, and a result. Each step is a place users can quit. This guide walks through the process in order and gives one UX fix for each step.',
    eyebrow: 'Guide · KYC',
    h1: 'KYC onboarding process: the steps and where users drop off',
    published: '2026-12-01', updated: '2026-12-06',
    faqSeparate: true,
    faq: [
      ['How long does KYC onboarding take?', 'It depends on the checks your flow runs and the verification provider. State only what your own flow measures, and track time to verify as a metric.'],
      ['Does a better UX weaken compliance?', 'No, as long as the required checks stay in place. Ask your compliance team which steps are fixed, then improve how users reach each one.'],
      ['Where should I start?', 'Find the step with the biggest drop-off, then fix that step first. The <a href="/guides/drop-off-method/">drop-off method</a> explains how to find it.'],
    ],
    related: [['KYC UX: why users drop off at ID verification', '/guides/kyc-drop-off-ux/'], ['KYC in crypto: what exchanges ask for, and where users quit', '/guides/kyc-crypto/'], ['ID upload UX checklist', '/guides/id-upload-ux-checklist/'], ['The Drop-off Method: find it, prove it, fix it', '/guides/drop-off-method/']],
    blocks: [
      { type: 'short', title: 'Short answer', text: 'KYC onboarding is the sequence a customer goes through to prove who they are: personal details, an ID document, a selfie or liveness check, and a result. Each step is a place users can quit. Most drop-off happens at document capture and the liveness check, so fix those two steps first and tell users what each one needs before the camera or upload starts.' },
      { type: 'prose', html: '<p>New to the term? Read <a href="/guides/kyc-verification-meaning/">what KYC verification means</a>.</p>' },
      { type: 'prose', html: `<p>Your KYC onboarding is the first real test of your product. Before a customer can open an account, use a payment feature, or get a loan, they have to prove who they are. The process looks simple on a product roadmap. For the user, it is a series of steps with unclear requirements, camera permissions, and waiting.</p><p>This guide walks through the process in order. For each step, it names the common UX problem and gives one fix you can test. It does not cover which checks your compliance team must run. Those are set by your regulator and your risk policy. The UX question is how the user gets through them. For real waiting times, see <a href="/guides/how-long-does-kyc-verification-take/">how long KYC verification takes</a>.</p>` },
      { type: 'prose', title: 'What KYC onboarding is', html: `<p>KYC stands for "know your customer". It is the set of checks a business runs to confirm a customer's identity before it provides a service. Most digital KYC flows collect the same core inputs: name, date of birth, address, a government ID, and a live selfie or video check that matches the face to the ID.</p><p>The steps are set by compliance. The screens, wording, and order around them are set by design. That gap is where most of the UX work sits.</p>` },
      { type: 'table', title: 'The four steps in order', head: ['Step', 'What the user does', 'Common UX problem', 'Fix'], rows: [
        ['1. Details', 'Enters name, date of birth, address', 'Too many fields shown at once, no reason given for each', 'Show only the fields needed now. Say why each one is asked.'],
        ['2. ID capture', 'Uploads or photographs an ID document', 'Blurry or cut-off photos fail with no clear reason; no guidance on lighting or framing', 'Show a frame guide before capture. Explain the specific failure ("glare on the photo", "corner cut off"). Let the user retry without starting over.'],
        ['3. Liveness or selfie', 'Looks at the camera, follows prompts', 'Permission prompts appear without context; a failed check gives no retry route', 'Ask for camera access just before the step, with one line on why. Offer a second attempt and a clear fallback if the check keeps failing.'],
        ['4. Result', 'Waits for approval or sees a decision', 'Waiting with no progress; a rejection with no next step', 'Show progress while the check runs. For a rejection, say what happens next and how to appeal or try again.'],
      ] },
      { type: 'prose', title: 'Where users drop off', html: `<p>Most published figures on identity verification drop-off measure the whole onboarding, not one screen. The three figures below are the ones we can trace to a source. Use them as direction.</p><ul><li><a href="https://financialit.net/news/artificial-intelligence/financial-providers-are-ready-agentic-ai-onboarding-consumers-arent" target="_blank" rel="noopener">Signicat (2026)</a>: 60% of European consumers abandoned an online financial application in the last year, down from 68% in 2022. Figures cover the financial onboarding journey as a whole, not one check.</li><li><a href="https://www.innovatrics.com/news/passive-liveness-check-compared-to-active-check/" target="_blank" rel="noopener">Innovatrics</a>: 63% of users completed active liveness checks, compared with 99.9% for passive liveness. This comes from one customer, so treat it as a single case.</li><li><a href="https://www.flatstudio.co/blog/fintech-onboarding-ux-kyc-drop-off" target="_blank" rel="noopener">Flatstudio</a>: drop-off fell from 48% to 30% after UX changes on one European banking project.</li></ul><p>The pattern across the three is the same: the steps that ask the user to do something with a camera or a document lose the most people. For the full list of causes and fixes, read the <a href="/guides/kyc-drop-off-ux/">KYC drop-off guide</a>.</p>` },
      { type: 'prose', title: 'Checklist for your own flow', html: `<p>Use this on your own onboarding. You do not need to buy anything to run it.</p><ol><li>Map every step a user passes through, from the first screen to the result.</li><li>Record the completion rate for each step, not just the overall rate.</li><li>Count retries per capture. Many retries on one step means a usability problem, not a user problem.</li><li>Check every error message. Does it say what went wrong and what to do next?</li><li>Test the flow on a phone with a real ID and a poor-light room.</li><li>Confirm with compliance which steps are fixed, so you know which parts you can change.</li></ol>` },
      { type: 'prose', title: 'How to measure a change', html: `<p>Measure before you change anything. Track completion rate per step, retries per capture, and time to verify. Change one step at a time, then compare the same metrics over the same period. A small lift on one step is a real result. A lift across the whole flow with several changes at once is hard to attribute.</p>` },
      { type: 'table', title: 'What to investigate when verification stalls', head: ['Step', 'What users need to know', 'What your team should check'], rows: [
        ['Details', 'Why each detail is needed and how to enter it', 'Check field errors separately from people who leave before submitting.'],
        ['ID capture', 'Accepted documents and how to frame the image', 'Group failed attempts by reason and check whether users can recover on retry.'],
        ['Liveness', 'Why the camera is needed and how to retry', 'Separate camera permission denials from failed captures.'],
        ['Result', 'Whether the review is pending and what they can do next', 'Measure time to decision and check whether people can return and find their status.'],
      ] },
      { type: 'prose', html: `<p>For a screen-level example, see our <a href="/work/kyc-id-upload-redesign/">KYC ID upload redesign concept</a>. For help reviewing your own flow, see what a <a href="/services/ux-audit/#kyc-h">fintech onboarding UX audit</a> covers.</p>` },
      { type: 'faq', title: 'Frequently asked questions' },
      { type: 'prose', html: `<p>Need a second pair of eyes on your onboarding? <a href="/services/ux-audit/">See UX audit services</a>.</p>` },
    ],
  },
  {
    route: '/guides/heuristic-evaluation/', kind: 'guide', slug: 'heuristic-evaluation', topic: 'audits', topicLabel: 'UX audits', coverAlt: 'Cover: What is a heuristic evaluation? A card lists four usability rules: visibility of status, error prevention, recognition over recall and help users recover.',
    takeaways: [
      'It is an expert review against known rules, usually 1 to 3 reviewers.',
      'It finds usability problems fast but cannot show how real users behave.',
      'Pair it with user tests or analytics to know which problems matter most.',
    ], crumb: ['Guides', '/guides/'], name: 'What is a heuristic evaluation?',
    title: 'What Is a Heuristic Evaluation? A Plain Guide | Sebs UX Studio',
    description: 'A heuristic evaluation is a fast expert review of a product against usability rules. Here is how it works, when to use it, and how it differs from a UX audit.',
    dek: "A heuristic evaluation is a review where one or more experts check a product against a set of usability rules, such as Nielsen's 10 heuristics. It finds problems quickly and cheaply, without users. It works best as a first pass, before testing with real people.",
    eyebrow: 'Guide · UX audit',
    h1: 'What is a heuristic evaluation?',
    published: '2026-12-01', dateModified: '2026-12-01', read: 4,
    faq: [
      ['How many reviewers do I need?', 'One reviewer finds some problems. Several reviewers find more, and they find different ones. Nielsen Norman Group advises that "ideally, three to five people should independently evaluate the same interface." (Source: <a href="https://www.nngroup.com/articles/how-to-conduct-a-heuristic-evaluation/" target="_blank" rel="noopener">Nielsen Norman Group, "How to Conduct a Heuristic Evaluation"</a>.)'],
      ['Is a heuristic evaluation the same as a UX audit?', 'No. A heuristic evaluation lists problems against rules. A UX audit adds a drop-off map, evidence for each problem, and a ranked fix list. <a href="/guides/what-is-a-ux-audit/">Read what a UX audit includes</a>.'],
      ['How long does it take?', 'It depends on the size of the flow. A single sign-up flow is a few hours for one reviewer.'],
    ],
    related: [['What is a UX audit? What you get, an example and the cost', '/guides/what-is-a-ux-audit/'], ['B2B SaaS website UX audit checklist', '/guides/ux-audit-checklist-b2b-saas/'], ['The Drop-off Method: find it, prove it, fix it', '/guides/drop-off-method/']],
    blocks: [
      { type: 'prose', title: 'The definition', html: `<p>A heuristic evaluation is a usability review where one or more experts check a product against a set of rules of good design, called heuristics. The expert walks through a task, notes each problem, and names the rule it breaks.</p><p>It is fast and cheap, and it needs no test users. It cannot tell you how real people behave, so it works best as a first pass before you test with users.</p>` },
      { type: 'prose', title: "Nielsen's 10 usability heuristics", html: `<p>These are the rules most reviewers use. (Source: <a href="https://www.nngroup.com/articles/ten-usability-heuristics/" target="_blank" rel="noopener">Nielsen Norman Group, "10 Usability Heuristics for User Interface Design"</a>.)</p><ol><li><strong>Visibility of system status:</strong> tell users what is happening, with timely feedback.</li><li><strong>Match between system and the real world:</strong> use words and concepts the user knows.</li><li><strong>User control and freedom:</strong> give an easy way out, such as undo or back.</li><li><strong>Consistency and standards:</strong> the same action looks and works the same everywhere.</li><li><strong>Error prevention:</strong> stop problems before they happen, where you can.</li><li><strong>Recognition rather than recall:</strong> show options instead of making users remember them.</li><li><strong>Flexibility and efficiency of use:</strong> let experienced users go faster with shortcuts.</li><li><strong>Aesthetic and minimalist design:</strong> show only what is needed for the task.</li><li><strong>Help users recognize, diagnose and recover from errors:</strong> say what went wrong in plain language and how to fix it.</li><li><strong>Help and documentation:</strong> make help easy to find, and short.</li></ol>` },
      { type: 'prose', title: 'How to run one', html: `<ol><li><strong>Pick the flow.</strong> Choose one task, such as signing up or completing a first purchase.</li><li><strong>Set the rules.</strong> Use the list above, or a shorter list for your product.</li><li><strong>Walk through the task.</strong> Go from the first screen to the result, as a new user would.</li><li><strong>Note each issue.</strong> Write down the screen, what happened, and which rule it breaks.</li><li><strong>Rate severity.</strong> Mark each issue High, Medium or Low, by how often it happens and how much it hurts.</li></ol>` },
      { type: 'table', title: 'Heuristic evaluation vs usability testing vs UX audit', head: ['<span class="sr-only">Criterion</span>', 'Heuristic evaluation', 'Usability testing', 'UX audit'], rows: [
        ['Who does it', '1 to 5 experts', 'Real users', 'Experts, with user data where it exists'],
        ['What it finds', 'Problems against known rules', 'How real people struggle', 'Where users drop off, why, and what to fix first'],
        ['Time', 'Hours to days', 'Days to weeks', 'About 5 days'],
        ['Best for', 'A fast first pass', 'Seeing real behaviour', 'Deciding what to fix first'],
      ] },
      { type: 'prose', title: 'When it is enough and when it is not', html: `<p>A heuristic evaluation is enough to catch obvious problems in a small flow, such as a broken error message or a missing back button. It is not enough to know which problem costs you the most users. For that, add your funnel numbers, session recordings or a few user tests. The <a href="/guides/what-is-a-ux-audit/">UX audit guide</a> shows how the two fit together.</p>` },
      { type: 'faq', title: 'FAQ' },
      { type: 'prose', title: 'Next step', html: `<p>Want an expert to run one on your product, and rank what to fix first? <a href="/services/ux-audit/">See UX audit services</a>.</p>` },
    ],
  },
  {
    route: '/guides/saas-onboarding-checklist/', kind: 'guide', slug: 'saas-onboarding-checklist', topic: 'audits', topicLabel: 'UX audits', coverAlt: 'SaaS onboarding checklist cover: 12 checks in sign-up, setup and first win',
    takeaways: [
      'Measure the first win: the moment a new user gets value.',
      'Remove setup steps that come before the first win.',
      'Empty screens should tell users what to do next.',
    ], crumb: ['Guides', '/guides/'], name: 'SaaS onboarding checklist: 12 checks for the first week',
    title: 'SaaS Onboarding Checklist: 30-Day Plan + 12 Checks | Sebs UX Studio',
    description: 'A SaaS onboarding checklist for a new user\'s first 30 days: 12 first-week checks, what to review on day 7, 14 and 30, and templates you can copy.',
    dek: 'A SaaS onboarding checklist is a list of checks that confirm a new user reaches their first useful result. This one has 12 checks across sign-up, setup and first win, plus a template you can copy. Run it on your own product before you change anything.',
    eyebrow: 'Guide · UX audit',
    h1: 'SaaS onboarding checklist: a 30-day plan and 12 first-week checks',
    published: '2026-12-01', updated: '2026-12-16',
    faq: [
      ['How many checks should I run?', 'All 12 once, then re-run the ones that failed after each change.'],
      ['Who should run it?', 'A product person and a designer, using a real new-user account.'],
      ['Is this the same as a UX audit checklist?', 'No. This list covers onboarding only. The <a href="/guides/ux-audit-checklist-b2b-saas/">B2B SaaS checklist</a> covers the whole website.'],
      ['What should a SaaS onboarding email say?', 'Name the step the user stopped at, say how long it takes to finish, and give one button that goes straight back to that step. Send it only to users who haven\'t reached the first win, and stop once they do.'],
      ['How many items should an onboarding checklist have?', 'Five or fewer, each one leading to the first win. Start with one item already done, and tick items from real product events rather than a "mark as done" button.'],
    ],
    related: [['The Drop-off Method: find it, prove it, fix it', '/guides/drop-off-method/'], ['B2B SaaS website UX audit checklist', '/guides/ux-audit-checklist-b2b-saas/'], ['What is a UX audit? What you get, an example and the cost', '/guides/what-is-a-ux-audit/']],
    blocks: [
      { type: 'prose', title: 'What onboarding is for', html: `<p>Onboarding is the first week of a new user's life in your product. Its job is to get them to one first useful result, quickly and without help. If they reach it, they are much more likely to stay. If they don't, they usually leave without telling you why.</p><p>Run the checklist with a real new-user account, not your admin account. Go from the first sign-up screen to the first result, and answer each check yes or no.</p>` },
      { type: 'prose', title: 'The checklist: 12 checks', html: `<h3>Sign-up (4 checks)</h3><ol><li><strong>Is every field needed right now?</strong> Count the fields before the first useful screen. Each one should be needed for the next step, not "nice to have" later.</li><li><strong>Can people sign up with the login they already use?</strong> If your buyers use Google or Microsoft at work, offer it.</li><li><strong>Is the password rule shown before people type?</strong> Showing it after a failed attempt makes people guess.</li><li><strong>Does verification wait until it's needed?</strong> If email verification blocks people before they see any value, ask whether it can come later.</li></ol><h3>Setup (4 checks)</h3><ol start="5"><li><strong>Is setup separate from value?</strong> If people must configure everything before they see anything, move the first result ahead of the setup.</li><li><strong>Is there sample data or a template?</strong> An empty first screen gives the user nothing to act on.</li><li><strong>Can the user skip the tour and come back to it?</strong> A forced tour makes people click through screens they don't need.</li><li><strong>Does the progress show how many steps are left?</strong> Name the steps and mark the current one.</li></ol><h3>First win (4 checks)</h3><ol start="9"><li><strong>Is the first win defined?</strong> Write one sentence: what does a good new user do in their first session? Every check depends on this.</li><li><strong>Can a new user reach the first win in one session?</strong> Time it on a real account.</li><li><strong>Do empty states say what to do next?</strong> Each empty screen needs one clear action, not just a blank page.</li><li><strong>Does someone who stops halfway get a reason to come back?</strong> An email or reminder should bring them back to the next step.</li></ol>` },
      { type: 'table', title: '30-day SaaS onboarding checklist', intro: 'The 12 checks cover the first week. Use this list to keep checking until day 30.', head: ['When', 'What to check', 'Signal that it\'s working'], rows: [
        ['Day 1', 'The user reaches one first win before setup ends', 'They complete the first key action in their first session'],
        ['Day 7', 'The 12 first-week checks above', 'They come back on their own at least once'],
        ['Day 14', 'A second use case or a teammate invite', 'They use a second feature or invite someone'],
        ['Day 30', 'Whether they still use it, and why people left', 'They\'re active in week 4; you know the top reason people stopped'],
      ], note: 'If a row fails, fix the earliest one first. Each later row depends on the one before it.' },
      { type: 'table', title: 'Template: copy into a spreadsheet', intro: '<p>The 12 checks, the day 1 to 30 plan and the measurement worksheet in one sheet. No email needed.</p><p><a class="btn btn-primary" href="/downloads/sebs-saas-onboarding-checklist-30-day.xlsx" download>Download the 30-day onboarding checklist (Excel)</a></p>', head: ['Check', 'Pass / Fail', 'Owner', 'Fix'], rows: [
        ['Every field is needed right now', '', '', ''],
        ['Sign-up with the login buyers already use', '', '', ''],
        ['Password rule shown before typing', '', '', ''],
        ['Verification waits until it\'s needed', '', '', ''],
        ['Setup is separate from value', '', '', ''],
        ['Sample data or a template is present', '', '', ''],
        ['Tour can be skipped and reopened', '', '', ''],
        ['Progress shows the steps left', '', '', ''],
        ['First win is written in one sentence', '', '', ''],
        ['First win is reached in one session', '', '', ''],
        ['Empty states say what to do next', '', '', ''],
        ['Stopped users get a reason to return', '', '', ''],
      ] },
      { type: 'table', title: 'Onboarding measurement worksheet', head: ['Stage', 'Track', 'If users stall, check', 'Owner / next action'], rows: [
        ['Sign-up', 'Completed sign-ups divided by sign-ups started', 'Review required fields, validation errors, and whether users return after email verification.', ''],
        ['Setup', 'Accounts that complete the required setup divided by accounts that start it', 'Check failed imports, permission errors, and whether users can resume setup.', ''],
        ['First useful result', 'New accounts that reach a defined first result within seven days divided by eligible new accounts', 'Try the flow with an empty account. Verify the next action is clear and that the completion event fires.', ''],
      ] },
      { type: 'prose', html: `<p>Copy these rows into the same spreadsheet. Record the baseline, assign an owner, and compare the same metric after the fix. For example, a reporting app might define first value as viewing a report generated from the customer’s own data.</p>` },
      { type: 'prose', title: 'SaaS onboarding templates you can copy', html: `<p>The checklist tells you what to check. These six templates give you the words and the layout to fix what fails. Replace anything in [brackets] with your own product's details. Each template names the checks it fixes.</p><p>Why bother with the screens and not just a checklist widget? Because most new users never finish one. Userpilot's onboarding benchmark puts the average onboarding checklist completion rate at 19.2%. That's about one in five users. The time to fix this is short, too. In ChartMogul's January 2026 survey of 200 software products, 57% used a free trial as the main way in, and among products with a trial, 14 days was the most common length (62%). Whatever a new user sees in those two weeks decides whether they stay.</p><figure class="cp-fig"><img src="/assets/guides/saas-onboarding/onboarding-checklist-completion-benchmark-1200.webp" srcset="/assets/guides/saas-onboarding/onboarding-checklist-completion-benchmark-800.webp 800w, /assets/guides/saas-onboarding/onboarding-checklist-completion-benchmark-1200.webp 1200w" sizes="(min-width:728px) 680px, calc(100vw - 40px)" width="1200" height="630" alt="Most users never finish onboarding checklists: the average completion rate is 19.2%, about 1 in 5" loading="lazy" decoding="async"></figure><h3>Template 1: Define the first win</h3><p><strong>Use it when:</strong> you can't say in one sentence what a good new user does in their first session. Write this before you change any screen. Every other template points people towards it.</p><div class="cp-copybox"><p>A new user has succeeded when they [do one specific action] within [a time limit]. We'll know because [a tracking event] fires.</p></div><p><strong>Example (invoicing app):</strong> A new user has succeeded when they send their first invoice within their first session. We'll know because <code>invoice_sent</code> fires.</p><p><strong>How to choose the action:</strong> look at users who are still active after 30 days, and list what they did in their first week. The earliest action most of them share is your first win. Customer.io describes the same method in its SaaS activation playbook (November 2026).</p><p><strong>Mistake to avoid:</strong> choosing an action that only shows setup, such as "completed profile". The first win should be a result the user wanted when they signed up.</p><p><strong>Fixes checks:</strong> 9 (Is the first win defined?) and 10 (Can a new user reach it in one session?).</p><figure class="cp-fig"><img src="/assets/guides/saas-onboarding/template-first-win-definition-1200.webp" srcset="/assets/guides/saas-onboarding/template-first-win-definition-800.webp 800w, /assets/guides/saas-onboarding/template-first-win-definition-1200.webp 1200w" sizes="(min-width:728px) 680px, calc(100vw - 40px)" width="1200" height="630" alt="Template for defining the first win: a new user has succeeded when they do one action within a time limit, and we&#x27;ll know because an event fires" loading="lazy" decoding="async"></figure><h3>Template 2: Welcome screen</h3><p><strong>Use it when:</strong> new users land on a dashboard, a product tour or a blank home screen.</p><div class="cp-copybox"><p><strong>Welcome, [first name]. Let's [first win].</strong></p><p>It takes about [X] minutes. You can finish setup later.</p><p>[Button: Start with [first step]] [Link: Look around first]</p></div><p><strong>Why it works:</strong> the first line names a result, not a place ("Welcome to your dashboard"). The second line answers "how long will this take?" before anyone has to ask. The link respects people who want to explore first. Research from Nielsen Norman Group (NN/g) by Page Laubheimer (2023) found that users frequently skip onboarding tutorials, and that tutorials don't reliably help people do the task later. So the welcome screen should start the real task, not explain the product.</p><p><strong>Mistake to avoid:</strong> a carousel of feature slides before the product. In its analysis of mobile-app onboarding, NN/g advises skipping this kind of onboarding whenever possible (Alita Kendrick, 2020). We apply the same rule to web products.</p><p><strong>Fixes checks:</strong> 5 (Is setup separate from value?) and 7 (Can the user skip the tour?).</p><figure class="cp-fig"><img src="/assets/guides/saas-onboarding/template-welcome-screen-1200.webp" srcset="/assets/guides/saas-onboarding/template-welcome-screen-800.webp 800w, /assets/guides/saas-onboarding/template-welcome-screen-1200.webp 1200w" sizes="(min-width:728px) 680px, calc(100vw - 40px)" width="1200" height="630" alt="Welcome screen template with three numbered parts: a headline naming the first win, the time it takes, and one button with a &quot;look around first&quot; link" loading="lazy" decoding="async"></figure><h3>Template 3: Empty state</h3><p><strong>Use it when:</strong> a new user opens a page that will be full of their data later, but is empty now.</p><div class="cp-copybox"><p><strong>No [items] yet.</strong></p><p>[Items] are where you [benefit].</p><p>[Button: Create your first [item]] [Link: Try it with sample data]</p></div><p><strong>Why it works:</strong> NN/g's guidelines for empty states in complex applications (Kate Kaplan, 2021) say to use them to show system status, to teach in context, and to give a direct path to the task that fills the space. This template does all three in three lines. The sample-data link helps people who want to see the result before they put their own data in.</p><p><strong>Mistake to avoid:</strong> "Nothing to show" or "No results". It tells people the screen is empty, but not what to do about it.</p><p><strong>Fixes checks:</strong> 6 (Is there sample data or a template?) and 11 (Do empty states say what to do next?).</p><figure class="cp-fig"><img src="/assets/guides/saas-onboarding/template-empty-state-1200.webp" srcset="/assets/guides/saas-onboarding/template-empty-state-800.webp 800w, /assets/guides/saas-onboarding/template-empty-state-1200.webp 1200w" sizes="(min-width:728px) 680px, calc(100vw - 40px)" width="1200" height="630" alt="Empty state template with three numbered parts: say what goes here, say why it matters, and give one action plus a sample-data link" loading="lazy" decoding="async"></figure><h3>Template 4: Setup progress</h3><p><strong>Use it when:</strong> setup takes more than one screen, or a step makes people wait.</p><div class="cp-copybox"><p><strong>Step [2] of [4]: [Step name]</strong></p><p>About [X] minutes left. Next: [next step name].</p></div><p><strong>Why it works:</strong> people keep going when they can see the end. "Setting up your workspace… please wait" gives them nothing to measure. Naming every step and marking the current one answers "how much is left?" on every screen.</p><p><strong>Mistake to avoid:</strong> showing progress for the first few steps, then dropping it. The longest steps are usually near the end, which is where people need it most.</p><p><strong>Fixes check:</strong> 8 (Does progress show how many steps are left?).</p><figure class="cp-fig"><img src="/assets/guides/saas-onboarding/template-setup-progress-1200.webp" srcset="/assets/guides/saas-onboarding/template-setup-progress-800.webp 800w, /assets/guides/saas-onboarding/template-setup-progress-1200.webp 1200w" sizes="(min-width:728px) 680px, calc(100vw - 40px)" width="1200" height="630" alt="Setup progress before and after: a vague &quot;Setting up your workspace&quot; spinner, and a clear &quot;Step 2 of 4: Connect your bank&quot; with time left and named steps" loading="lazy" decoding="async"></figure><h3>Template 5: Come-back emails for users who stop</h3><p><strong>Use it when:</strong> people start setup but don't reach the first win. Send these only to users who haven't reached it, and stop the sequence the moment they do. PostHog's handbook describes the same rule for its own onboarding emails: exit people as soon as they convert.</p><p><strong>Day 1: pick up where they left off</strong></p><div class="cp-copybox"><p>Subject: Your [product] setup is [X]% done</p><p>Hi [first name], you stopped at [step name]. It takes about [X] minutes to finish, and then you can [first win].</p><p>[Button: Continue where you left off]</p></div><p><strong>Day 3: remove the blocker</strong></p><div class="cp-copybox"><p>Subject: Stuck on [step name]?</p><p>Hi [first name], most people stop here because [common reason]. Here's how to [fix, in one sentence]. Or reply to this email, and a person will help.</p><p>[Button: Finish [step name]]</p></div><p><strong>Day 7: show the result</strong></p><div class="cp-copybox"><p>Subject: What [first win] looks like</p><p>Hi [first name], here's the result you're [X] steps away from: [one sentence or a screenshot of the result].</p><p>[Button: Get there in [X] minutes]</p></div><p><strong>Mistake to avoid:</strong> a feature tour by email. Each email names one step, links straight to it, and has one button.</p><p><strong>Fixes check:</strong> 12 (Does someone who stops halfway get a reason to come back?).</p><figure class="cp-fig"><img src="/assets/guides/saas-onboarding/template-come-back-emails-1200.webp" srcset="/assets/guides/saas-onboarding/template-come-back-emails-800.webp 800w, /assets/guides/saas-onboarding/template-come-back-emails-1200.webp 1200w" sizes="(min-width:728px) 680px, calc(100vw - 40px)" width="1200" height="630" alt="Three come-back emails on a timeline at day 1, day 3 and day 7, with a note to stop the sequence the moment the user reaches the first win" loading="lazy" decoding="async"></figure><h3>Template 6: In-product checklist</h3><p><strong>Use it when:</strong> setup has several steps and you want one place where users can see them all.</p><div class="cp-copybox"><p><strong>Get set up · [2] of [5] done</strong></p><p>✓ Create your account</p><p>✓ [Second step]</p><p>○ [Step that leads to the first win] [Start · X min]</p><p>○ [First win]</p><p>○ [One step that brings in a teammate or data]</p></div><p><strong>Three rules:</strong></p><ol><li><strong>Five items or fewer,</strong> and each one must lead to the first win.</li><li><strong>Start with one item already done.</strong> Signing up counts. In a classic study (Nunes and Drèze, 2006), car-wash loyalty cards that came with 2 of 10 stamps already filled were completed far more often (34%) than 8-stamp cards that started empty (19%), even though both needed 8 more washes. People finish what looks already started.</li><li><strong>Tick items from real events,</strong> such as <code>bank_connected</code>, not when someone clicks "Mark as done". That keeps the checklist honest, and the same events feed your measurement worksheet.</li></ol><p><strong>Mistake to avoid:</strong> a long checklist of every feature. With average completion at 19.2%, every extra item is another reason to stop.</p><p><strong>Fixes checks:</strong> 8 (progress) and 9 (the first win is defined).</p><figure class="cp-fig"><img src="/assets/guides/saas-onboarding/template-checklist-widget-1200.webp" srcset="/assets/guides/saas-onboarding/template-checklist-widget-800.webp 800w, /assets/guides/saas-onboarding/template-checklist-widget-1200.webp 1200w" sizes="(min-width:728px) 680px, calc(100vw - 40px)" width="1200" height="630" alt="In-product checklist template: five items, two done, each linked to a tracking event such as bank_connected and invoice_sent" loading="lazy" decoding="async"></figure>` },
      { type: 'prose', title: 'Common gaps and fixes', html: `<p><strong>The first screen is empty.</strong> Users land on a blank dashboard with no next step. Fix: show one sample item and one button that creates a real one.</p><p><strong>Setup comes before value.</strong> Users must add a team, connect a tool and set rules before seeing a single result. Fix: let them see a result with sample data first, then ask for setup.</p><p><strong>Errors lose what the user typed.</strong> A failed check clears the form. Fix: keep the entered values and say what to change.</p>` },
      { type: 'prose', title: 'How to use the checklist', html: `<p>Run all 12 checks once. Mark each one pass or fail, then rank the fails by how many users they affect and how long the fix takes. Start with the big problems that are fast to fix. For where users drop off inside the flow, use the <a href="/guides/drop-off-method/">Drop-off Method</a>.</p>` },
      { type: 'prose', title: 'How we use this checklist in a 5-day UX audit', html: `<p>This is the same checklist we use when a team books a UX audit. Here's how the five days run.</p><ol><li><strong>Day 1: Find the quit point.</strong> We count how many new users reach sign-up, setup and the first win, using your analytics. The biggest drop is where we look first. You get a drop-off map.</li><li><strong>Days 2–3: Prove why people leave.</strong> We run all 12 checks on a real new account, from the first sign-up screen to the first win. Then we watch session recordings of the worst step. You get annotated screens.</li><li><strong>Day 4: Rank every fix.</strong> We score each failed check on how much it hurts and how long it takes to fix. Fixes that hurt a lot and are quick go first. You get a ranked fix list.</li><li><strong>Day 5: Hand over the fixes.</strong> We rewrite the failing screens and emails with the templates above, using your product's real words. Then we walk your team through every fix. You get new copy and a 30-minute walkthrough.</li></ol><p>We never remove a step your compliance team requires. We make the screens around it clearer.</p><figure class="cp-fig"><img src="/assets/guides/saas-onboarding/how-we-run-the-onboarding-checklist-1200.webp" srcset="/assets/guides/saas-onboarding/how-we-run-the-onboarding-checklist-800.webp 800w, /assets/guides/saas-onboarding/how-we-run-the-onboarding-checklist-1200.webp 1200w" sizes="(min-width:728px) 680px, calc(100vw - 40px)" width="1200" height="630" alt="How we run the onboarding checklist in a 5-day UX audit: day 1 find the quit point, days 2 to 3 prove why people leave, day 4 rank every fix, day 5 hand over the fixes" loading="lazy" decoding="async"></figure><p><a class="btn btn-primary" href="/services/ux-audit/">See UX audit services</a></p><p>See how these checks appear in a real-format report: <a href="/guides/ux-audit-report-example/">UX audit report example</a>.</p>` },
      { type: 'faq', title: 'FAQ' },
      { type: 'prose', title: 'Next step', html: `<p>Want an expert to run this on your product, find the step where users quit, and rank the fixes? <a href="/services/ux-audit/">See UX audit services</a>.</p>` },
      { type: 'sources', title: 'Sources', html: `<ul><li>Userpilot, "User Onboarding Metrics" (updated November 2026), citing Userpilot's onboarding benchmark. <a href="https://userpilot.com/blog/user-onboarding-metrics/" rel="noopener">https://userpilot.com/blog/user-onboarding-metrics/</a></li><li>ChartMogul, Kyle Poyar, "The SaaS Conversion Report" (survey of 200 software products, January 2026; published 4 February 2026). <a href="https://chartmogul.com/reports/saas-conversion-report/" rel="noopener">https://chartmogul.com/reports/saas-conversion-report/</a></li><li>Nielsen Norman Group, Page Laubheimer, "Onboarding Tutorials vs. Contextual Help" (12 February 2023). <a href="https://www.nngroup.com/articles/onboarding-tutorials/" rel="noopener">https://www.nngroup.com/articles/onboarding-tutorials/</a></li><li>Nielsen Norman Group, Alita Kendrick, "Mobile-App Onboarding: An Analysis of Components and Techniques" (21 June 2020). <a href="https://www.nngroup.com/articles/mobile-app-onboarding/" rel="noopener">https://www.nngroup.com/articles/mobile-app-onboarding/</a></li><li>Nielsen Norman Group, Kate Kaplan, "Designing Empty States in Complex Applications: 3 Guidelines" (19 September 2021). <a href="https://www.nngroup.com/articles/empty-state-interface-design/" rel="noopener">https://www.nngroup.com/articles/empty-state-interface-design/</a></li><li>Nunes, J. C. and Drèze, X., "The Endowed Progress Effect: How Artificial Advancement Increases Effort", Journal of Consumer Research, 32(4), 2006.</li><li>Customer.io, Molly Evola, "The SaaS activation playbook" (November 2026). <a href="https://customer.io/learn/product-led-growth/saas-activation-playbook" rel="noopener">https://customer.io/learn/product-led-growth/saas-activation-playbook</a></li><li>PostHog handbook, "Onboarding and lifecycle emails". <a href="https://posthog.com/handbook/marketing/onboarding-and-lifecycle-emails" rel="noopener">https://posthog.com/handbook/marketing/onboarding-and-lifecycle-emails</a></li></ul>` },
    ],
  },
];


export const guidesIndex = {
  route: '/guides/', kind: 'index',
  title: 'UX Guides for SaaS, Fintech and AI Onboarding | Sebs UX Studio',
  description: 'Practical guides on sign-up and onboarding UX for SaaS, fintech and AI products: find where users quit, run a UX audit, and fix the step that matters.',
};

export const servicesIndex = {
  route: '/services/', title: 'UX Services for Fintech and SaaS | Sebs UX Studio',
  description: 'UX audits, redesign sprints, product build and polish, and team coaching for fintech and SaaS teams. Find where users leave, then fix it.',
};

/* ---------------------------------------------------------------- rendering */
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
const ext = u => /^https?:/.test(u);

function block(b, idx) {
  switch (b.type) {
    case 'cards': return `<section class="cp-sec"><div class="wrap"><h2 class="cp-h2">${b.title}</h2><ul class="cp-cards" data-n="${b.items.length}">${b.items.map(([t, x]) => `<li><h3>${t}</h3><p>${x}</p></li>`).join('')}</ul></div></section>`;
    case 'prose': return `<section class="cp-sec"><div class="wrap"><div class="cp-prose${b.title ? '' : ' cp-noh'}">${b.title ? `<h2 class="cp-h2">${b.title}</h2>` : ''}${b.html}</div></div></section>`;
    case 'list': return `<section class="cp-sec"><div class="wrap"><div class="cp-prose"><h2 class="cp-h2">${b.title}</h2><ul class="cp-list">${b.items.map(i => `<li>{{icon:check}}<span>${i}</span></li>`).join('')}</ul></div></div></section>`;
    case 'check': return `<section class="cp-sec"><div class="wrap"><div class="cp-prose"><h2 class="cp-h2">${b.title}</h2>${b.nng ? `<p class="cp-nng"><b>Principle:</b> ${b.nng}</p>` : ''}<ul class="cp-check">${b.items.map(i => `<li><span class="box" aria-hidden="true"></span><span>${i}</span></li>`).join('')}</ul></div></div></section>`;
    case 'steps': return `<section class="cp-sec"><div class="wrap"><h2 class="cp-h2">${b.title}</h2><ol class="cp-steps" data-n="${b.items.length}">${b.items.map(([t, x], n) => `<li><span class="sn">0${n + 1}</span><h3>${t}</h3><p>${x}</p></li>`).join('')}</ol></div></section>`;
    case 'figure': return `<section class="cp-sec cp-fig"><div class="wrap"><figure><img src="${b.src}" alt="${esc(b.alt)}" width="${b.w}" height="${b.h}" loading="lazy"><figcaption>${b.caption}</figcaption></figure></div></section>`;
    case 'cause': return `<section class="cp-sec"><div class="wrap"><div class="cp-prose cp-cause"><h2 class="cp-h2"><span class="cn">${b.n}</span>${b.title}</h2><p>${b.text}</p><p class="cp-fix"><b>Fix:</b> ${b.fix}</p>${b.nng ? `<p class="cp-nng"><b>Principle:</b> ${b.nng}</p>` : ''}</div></div></section>`;
    case 'table': return `<section class="cp-sec"><div class="wrap"><div class="cp-prose"><h2 class="cp-h2">${b.title}</h2>${b.intro ? (b.intro.startsWith('<') ? b.intro : `<p>${b.intro}</p>`) : ''}<div class="cp-tbl" tabindex="0" role="region" aria-label="${b.title.replace(/<[^>]*>/g, '')} (scrolls sideways on small screens)"><table><thead><tr>${b.head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${b.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${b.note ? `<p>${b.note}</p>` : ''}</div></div></section>`;
    case 'faq': return `<section class="cp-sec"><div class="wrap"><div class="cp-prose"><h2 class="cp-h2">${b.title || 'Questions'}</h2><div class="cp-faq">${b.items.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></div></section>`;
    case 'links': return `<section class="cp-sec"><div class="wrap"><div class="cp-prose"><h2 class="cp-h2">${b.title}</h2><ul class="cp-links">${b.items.map(([t, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${t}{{icon:ext}}<span class="sr-only"> (opens in a new tab)</span></a></li>`).join('')}</ul></div></div></section>`;
    case 'note': return `<section class="cp-sec"><div class="wrap"><div class="cp-prose"><p class="cp-note">${b.html}</p></div></div></section>`;
    case 'short': return `<aside class="gd-key gd-short" aria-labelledby="gd-short-h"><h2 id="gd-short-h" class="gd-key-h">${b.title}</h2><p>${b.text}</p></aside>`;
    case 'sources': return `<section class="cp-sec"><div class="wrap"><div class="cp-prose cp-src"><h2 class="cp-h2 cp-src-h">${b.title}</h2>${b.html}</div></div></section>`;
    case 'partial': return `{{> ${b.name}}}`;
    default: return '';
  }
}

/* ---------------------------------------------------------------- guides: shared helpers */
export const TOPICS = [
  { key: 'audits', label: 'UX audits', slugs: ['what-is-a-ux-audit', 'heuristic-evaluation', 'ux-audit-checklist-b2b-saas', 'saas-onboarding-checklist', 'drop-off-method'] },
  { key: 'signup', label: 'Sign-up & forms', slugs: ['signup-drop-off-analysis', 'cut-fields-not-steps', 'error-messages', 'ab-test-sign-up', 'signup-flows-worth-copying'] },
  { key: 'kyc', label: 'KYC & identity', slugs: ['kyc-drop-off-ux', 'kyc-onboarding-process', 'id-upload-ux-checklist', 'kyc-crypto', 'kyc-verification-meaning', 'how-long-does-kyc-verification-take'] },
  { key: 'ai', label: 'AI products', slugs: ['accountability-check', 'explain-ai-rejections'] },
  { key: 'teardowns', label: 'Teardowns', slugs: ['calendly-onboarding-teardown', 'wise-signup-teardown'] },
];
const FEATURED = ['what-is-a-ux-audit', 'drop-off-method', 'ux-audit-checklist-b2b-saas'];
const GUIDE_UPDATED = '2026-11-27'; // sitemap lastmod for guides after the redesign
const guideBySlug = sl => pages.find(p => p.kind === 'guide' && p.slug === sl);
export const coverSrc = (g, w) => g.coverBase ? `${g.coverBase}-${w}.webp` : `/assets/guides/covers/${g.slug}-${w}.webp`;
export const coverOg = g => g.coverBase ? `${g.coverBase}-1200.webp` : `/assets/guides/covers/${g.slug}-og.jpg`;
export const guideLastmod = () => GUIDE_UPDATED;
export const hubLastmod = () => pages.filter(p => p.updated || p.dateModified).map(p => p.hubDate || p.updated || p.dateModified).sort().pop() || GUIDE_UPDATED;
const strip = h => String(h).replace(/\{\{icon:\w+\}\}/g, '').replace(/<[^>]*>/g, ' ').replace(/&[a-z]+;/g, ' ');
const readCache = new Map();
function readMin(g) {
  if (g.read) return g.read;
  if (!readCache.has(g.slug)) {
    const words = strip(g.blocks.map(b => block(b.type === 'faq' && !b.items ? { ...b, items: g.faq } : b)).join(' ')).split(/\s+/).filter(Boolean).length;
    readCache.set(g.slug, Math.max(1, Math.ceil(words / 220)));
  }
  return readCache.get(g.slug);
}
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const fmtDate = d => { const [y, m, dd] = d.split('-').map(Number); return `${dd} ${MONTHS[m - 1]} ${y}`; };
const slugify = t => t.toLowerCase().replace(/&[a-z]+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

// 3 related guides: guide entries from "related" first, topped up from the same topic, then from the rest. Never services or work pages.
export function relatedGuides(g) {
  const out = [];
  const add = x => { if (x && x.slug !== g.slug && !out.includes(x) && out.length < 3) out.push(x); };
  (g.related || []).filter(([, u]) => u.startsWith('/guides/')).forEach(([, u]) => add(guideBySlug(u.split('/')[2])));
  const t = TOPICS.find(t => t.key === g.topic);
  t.slugs.forEach(sl => add(guideBySlug(sl)));
  TOPICS.flatMap(t2 => t2.slugs).forEach(sl => add(guideBySlug(sl)));
  return out;
}

// One card = one link: the title is the link text, and a stretched ::after makes the whole card clickable.
export function guideCard(g, large = false) {
  return `<li class="gc${large ? ' gc-lg' : ''}" data-topic="${g.topic}"><img class="gc-img" src="${coverSrc(g, 800)}" srcset="${coverSrc(g, 800)} 800w, ${coverSrc(g, 1200)} 1200w" sizes="(min-width:1024px) 380px, (min-width:640px) 46vw, 100vw" width="1200" height="630" alt="${esc(g.coverAlt)}" loading="lazy" decoding="async"><div class="gc-body"><span class="gc-topic">${g.topicLabel}</span><h3 class="gc-title"><a class="gc-a" href="${g.route}">${g.name}</a></h3><p class="gc-sum">${g.cardDesc || g.description}</p><span class="gc-meta">${g.cardRead || readMin(g)} min read</span></div></li>`;
}

// the sample UX audit report page is a standalone page (not a guide entry), so its hub card is written here
function sampleCard() {
  const u = '/assets/guides/covers/ux-audit-report-example';
  return `<li class="gc" data-topic="audits"><img class="gc-img" src="${u}-800.webp" srcset="${u}-800.webp 800w, ${u}-1200.webp 1200w" sizes="(min-width:1024px) 380px, (min-width:640px) 46vw, 100vw" width="1200" height="630" alt="Cover of the sample UX audit report for the fictional payments product Ovalto" loading="lazy" decoding="async"><div class="gc-body"><span class="gc-topic">UX audits</span><h3 class="gc-title"><a class="gc-a" href="/guides/ux-audit-report-example/">UX audit report example: a free sample PDF</a></h3><p class="gc-sum">A 10-page sample UX audit report: drop-off map, annotated screens and a prioritized fix list. Use it as a template.</p><span class="gc-meta">Free PDF</span></div></li>`;
}

// "Latest guides" block for the home page, just above the FAQ
export function latestGuidesSection() {
  const g = ['what-is-a-ux-audit', 'ux-audit-checklist-b2b-saas', 'signup-drop-off-analysis'].map(guideBySlug);
  return `<section class="section lg-sec" id="guides" aria-labelledby="lg-title"><div class="wrap">
  <div class="lg-head"><h2 class="t-h1" id="lg-title">Latest guides</h2><a class="lg-all" href="/guides/">See all guides <span aria-hidden="true">→</span></a></div>
  <ul class="gx-grid">${g.map(x => guideCard(x)).join('')}</ul>
</div></section>`;
}

function guideBody(p) {
  // article blocks: add ids to the H2s, collect the table of contents, and put the soft CTA after the 3rd H2
  const toc = []; const used = new Set(); let n = 0; let cta = false; const parts = [];
  const soft = `<aside class="gd-soft" aria-label="UX audit"><p>Want this done on your product? <a href="/services/ux-audit/">See the UX audit <span aria-hidden="true">→</span></a></p></aside>`;
  for (const b0 of p.blocks) {
    const b = b0.type === 'faq' && !b0.items ? { ...b0, items: p.faq } : b0;
    let h = block(b);
    h = h.replace(/<h2 class="cp-h2">(.*?)<\/h2>/g, (_, inner) => {
      const text = strip(inner.replace(/<span class="cn">.*?<\/span>/, '')).replace(/\s+/g, ' ').trim();
      let id = slugify(text) || 'section'; let k = 2; while (used.has(id)) id = `${slugify(text)}-${k++}`; used.add(id);
      toc.push([id, text]); n++;
      return `<h2 class="cp-h2" id="${id}">${inner}</h2>`;
    });
    parts.push(h);
    if (!cta && n >= 3) { parts.push(soft); cta = true; }
  }
  if (!cta) parts.push(soft);
  const tocList = `<ol>${toc.map(([id, t]) => `<li><a href="#${id}">${t}</a></li>`).join('')}</ol>`;
  const rel = relatedGuides(p);
  return `{{> nav}}
<main id="main">
<section class="work-head cp-head"><div class="wrap cp-crumbbar"><nav class="crumb-path" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li><a href="${p.crumb[1]}">${p.crumb[0]}</a></li><li><span aria-current="page">${p.name}</span></li></ol></nav></div></section>
<div class="wrap gd-grid" data-gd>
  <div class="gd-col">
    <header class="gd-head">
      <p class="t-label eyebrow-g">${p.topicLabel}</p>
      <h1 class="gd-h1">${p.h1}</h1>
      <p class="gd-sum">${p.dek || p.description}</p>
      <p class="gd-by">By <a href="/#about">Muhammad Haseeb</a> · Published <time datetime="${p.published}">${fmtDate(p.published)}</time>${p.updated ? ` · Updated <time datetime="${p.updated}">${fmtDate(p.updated)}</time>` : ''} · ${readMin(p)} min read</p>
    </header>
    <figure class="gd-cover"><img src="${coverSrc(p, 1200)}" srcset="${coverSrc(p, 1200)} 1200w${p.coverBase ? '' : `, ${coverSrc(p, 2400)} 2400w`}" sizes="(min-width:728px) 680px, calc(100vw - 40px)" width="1200" height="630" alt="${esc(p.coverAlt)}" fetchpriority="high" decoding="async"></figure>
    <aside class="gd-key" aria-labelledby="gd-key-h"><h2 id="gd-key-h" class="gd-key-h">Key takeaways</h2><ul>${p.takeaways.map(t => `<li>${esc(t)}</li>`).join('')}</ul></aside>
    <details class="gd-toc-m"><summary>On this page</summary>${tocList}</details>
    <div class="gd-body">${parts.join('\n')}</div>
  </div>
  <aside class="gd-rail"><nav class="gd-toc" aria-label="On this page"><h2 class="gd-toc-h">On this page</h2>${tocList}</nav></aside>
</div>
<section class="cp-sec cp-last gd-related"><div class="wrap"><h2 class="gx-h2">Related guides</h2><ul class="gx-grid">${rel.map(g => guideCard(g)).join('')}</ul></div></section>
{{> ${p.endCard ? 'cta-' + p.endCard : 'cta-flush'}}}
</main>
{{> footer}}`;
}

const UXA_SERVICE = {"@type": "Service", "name": "UX audit", "serviceType": "UX audit", "provider": {"@type": "ProfessionalService", "name": "Sebs UX Studio", "url": "__SITE__/", "priceRange": "$990–$8,000", "image": "__SITE__/assets/logo-wordmark-ink.svg", "telephone": "+92 337 2186894", "address": {"@type": "PostalAddress", "addressLocality": "Lahore", "addressCountry": "PK"}}, "areaServed": "Worldwide", "offers": {"@type": "Offer", "priceCurrency": "USD", "priceSpecification": {"@type": "PriceSpecification", "priceCurrency": "USD", "minPrice": 990, "maxPrice": 2500}, "description": "$990–$2,500 depending on the number of flows"}, "url": "__URL__", "description": "A 5-day UX audit for SaaS, fintech and AI-built products: find where users quit, why, and what to fix first."};
const UXA_FAQ = {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "What do your UX audit services include?", "acceptedAnswer": {"@type": "Answer", "text": "A drop-off map, annotated screens, a prioritized fix list and a 30-minute walkthrough call. See the sample above."}}, {"@type": "Question", "name": "Is a UX audit the same as usability testing?", "acceptedAnswer": {"@type": "Answer", "text": "No. Usability testing is one method. A UX audit combines your analytics, session recordings, usability rules and, where needed, user tests, then ranks what to fix."}}, {"@type": "Question", "name": "Can you audit a website, not just an app?", "acceptedAnswer": {"@type": "Answer", "text": "Yes. A website UX audit covers the pages that lead to sign-up: home, pricing and landing pages."}}, {"@type": "Question", "name": "Who does the audit?", "acceptedAnswer": {"@type": "Answer", "text": "Muhammad Haseeb, the founder. Your audit is never passed to a junior or a tool."}}, {"@type": "Question", "name": "What happens after the audit?", "acceptedAnswer": {"@type": "Answer", "text": "Your team builds the fixes, or we design them in a redesign sprint."}}, {"@type": "Question", "name": "How do we know the fixes worked?", "acceptedAnswer": {"@type": "Answer", "text": "Before we start, we agree on one number to watch, usually the share of users who pass the quit point."}}]};
function uxAuditJsonld(p) {
  const url = SITE + p.route;
  const fix = o => JSON.parse(JSON.stringify(o).replace(/__URL__/g, url).replace(/__SITE__/g, SITE));
  return [
    { '@context': 'https://schema.org', ...fix(UXA_SERVICE) },
    { '@context': 'https://schema.org', ...fix(UXA_FAQ) },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['Home', '/'], ['Services', '/services/'], ['UX audit', p.route]].map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: SITE + u })) },
  ];
}

export function contentBody(p) {
  if (p.custom === 'ux-audit') return '<<ux-audit>>';
  if (p.kind === 'guide') return guideBody(p);
  const rel = p.related ? `<section class="cp-sec cp-last"><div class="wrap"><h2 class="cp-h2">${p.relatedLabel || 'Related'}</h2><ul class="cp-related">${p.related.map(([t, u]) => `<li><a href="${u}"><span>${t}</span><span class="arr" aria-hidden="true">{{icon:arrow}}</span></a></li>`).join('')}</ul></div></section>` : '';
  const sec = p.secondary ? `<a class="btn btn-secondary" href="${p.secondary[1]}">${p.secondary[0]}</a>` : '';
  return `{{> nav}}
<main id="main">
<section class="work-head cp-head${p.kind === 'service' ? ' hero-green' : ''}"><div class="wrap cp-crumbbar"><nav class="crumb-path" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li><a href="${p.crumb[1]}">${p.crumb[0]}</a></li><li><span aria-current="page">${p.name}</span></li></ol></nav></div>
<div class="wrap${p.heroImg ? ' cp-hero' : ''}">
  <div class="cp-hero-copy">
  <p class="t-label eyebrow-g">${p.eyebrow}</p>
  <h1 class="work-title t-display">${p.h1}</h1>
  ${p.lede ? `<p class="t-xl work-sub">${p.lede}</p>` : ''}
  ${p.priceline ? `<p class="cp-price">${p.priceline}</p>` : ''}
  <div class="cp-actions"><a class="btn btn-primary" href="/start/" data-ba="${p.baLoc || 'services'}">Book a free 20-minute call</a>${sec}</div>
  </div>
  ${p.heroImg ? `<img class="cp-hero-img" src="${p.heroImg[0]}" alt="${esc(p.heroImg[3])}" width="${p.heroImg[1]}" height="${p.heroImg[2]}" fetchpriority="high">` : ''}
</div></section>
${p.blocks.map(block).join('\n')}
${rel}
{{> cta-flush}}
</main>
{{> footer}}`;
}

export function guidesIndexBody() {
  const featured = FEATURED.map(guideBySlug);
  return `{{> nav}}
<main id="main">
<section class="work-head cp-head"><div class="wrap">
  <p class="t-label eyebrow-g">Guides</p>
  <h1 class="work-title t-display">Practical guides on <span class="hl"><span class="nb">sign-up</span> and onboarding UX</span></h1>
  <p class="t-xl work-sub">Short, specific guides for teams who lose users at sign-up, onboarding and identity checks.</p>
  <div class="gx-chips" role="group" aria-label="Filter guides by topic" hidden><button type="button" class="gx-chip" data-filter="all" aria-pressed="true">All</button>${TOPICS.map(t => `<button type="button" class="gx-chip" data-filter="${t.key}" aria-pressed="false">${t.label}</button>`).join('')}</div>
  <p class="sr-only" role="status" id="gx-status"></p>
</div></section>
<section class="cp-sec gx-sec" id="gx-start" aria-labelledby="gx-start-h"><div class="wrap"><h2 class="gx-h2" id="gx-start-h">Start here</h2><ul class="gx-grid gx-feat">${featured.map(g => guideCard(g, true)).join('')}</ul></div></section>
${TOPICS.map(t => `<section class="cp-sec gx-sec gx-group" data-topic="${t.key}" aria-labelledby="gx-${t.key}"><div class="wrap"><h2 class="gx-h2" id="gx-${t.key}">${t.label}</h2><ul class="gx-grid">${t.slugs.map(sl => guideCard(guideBySlug(sl))).join('')}${t.key === 'audits' ? sampleCard() : ''}</ul></div></section>`).join('\n')}
<div class="cp-last"></div>
{{> cta-flush}}
</main>
{{> footer}}`;
}

export function faqJsonld(p) {
  if (!p.faq || !p.faqSeparate) return null;
  return { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: String(a).replace(/<[^>]*>/g, '') } })) };
}

export function jsonld(p) {
  if (p.custom === 'ux-audit') return uxAuditJsonld(p);
  const url = SITE + p.route;
  const crumbs = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['Home', '/'], [p.crumb[0], p.crumb[1]], [p.name, p.route]].map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: SITE + u })) };
  const main = p.kind === 'service'
    ? { '@context': 'https://schema.org', '@type': 'Service', name: p.name, description: p.description, url, provider: { '@type': 'ProfessionalService', name: 'Sebs UX Studio', url: SITE }, areaServed: 'Worldwide' }
    : p.published ? { '@context': 'https://schema.org', '@type': 'Article', headline: p.name, description: p.description, url, mainEntityOfPage: url, image: SITE + coverOg(p), datePublished: `${p.published}T09:00:00+05:00`, ...((p.updated || p.dateModified) ? { dateModified: `${p.updated || p.dateModified}T09:00:00+05:00` } : {}), author: { '@type': 'Person', '@id': `${SITE}/#person`, name: 'Muhammad Haseeb', url: `${SITE}/about/` }, publisher: { '@type': 'Organization', name: 'Sebs UX Studio', url: SITE } }
    : { '@context': 'https://schema.org', '@type': 'Article', headline: p.name, description: p.description, url, datePublished: '2026-11-01', author: { '@type': 'Person', name: 'Muhammad Haseeb' }, publisher: { '@type': 'Organization', name: 'Sebs UX Studio', url: SITE } };
  const faqLd = (p.faq && !p.faqSeparate) ? [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: String(a).replace(/<[^>]*>/g, '') } })) }] : [];
  return [main, ...faqLd, crumbs];
}

export function servicesIndexBody() {
  const ss = pages.filter(p => p.kind === 'service');
  return `{{> nav}}
<main id="main">
<section class="work-head cp-head"><div class="wrap">
  <p class="t-label eyebrow-g">Services</p>
  <h1 class="work-title t-display">Four ways to <span class="hl">work together</span></h1>
  <p class="t-xl work-sub">From a 5-day audit to a new product build. Pick the one that fits where your team is.</p>
</div></section>
<section class="cp-sec cp-last"><div class="wrap"><h2 class="sr-only">All services</h2><ul class="cp-cards cp-guides">${ss.map(g => `<li><a href="${g.route}"><span class="t-label eyebrow-g">${g.eyebrow}</span><h3>${g.name}</h3><p>${g.description}</p></a></li>`).join('')}</ul></div></section>
{{> cta-flush}}
</main>
{{> footer}}`;
}
