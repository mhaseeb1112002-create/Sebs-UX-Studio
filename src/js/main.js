(() => {
  const BASE = ''; // replaced at build time (BASE_PATH) for sub-path hosting
  if (window.top !== window.self) { try { window.top.location = window.self.location; } catch (e) { document.documentElement.style.display = 'none'; } } // clickjacking: never render inside a frame
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* fintech walkthrough mockup: scale the 460px artwork to fit narrow screens */
  $$('.wt-art').forEach(a => {
    const fit = () => a.style.setProperty('--wt-s', String(Math.min(1, a.clientWidth / 460)));
    fit();
    if ('ResizeObserver' in window) new ResizeObserver(fit).observe(a); else addEventListener('resize', fit);
  });

  /* header menu (below 860px): a full-width panel. Escape closes it and returns focus to the button. */
  const mbtn = $('.hd-menu'), mm = $('#site-menu');
  if (mbtn && mm) {
    const setMenu = (open, back) => { mm.hidden = !open; mbtn.setAttribute('aria-expanded', String(open)); if (open) $('a,button', mm)?.focus(); else if (back) mbtn.focus(); };
    mbtn.addEventListener('click', () => setMenu(mm.hidden));
    addEventListener('keydown', e => { if (e.key === 'Escape' && !mm.hidden) setMenu(false, true); });
    addEventListener('resize', () => { if (innerWidth > 860 && !mm.hidden) setMenu(false); });
    $$('a', mm).forEach(a => a.addEventListener('click', () => setMenu(false)));
    const sb = $('.hd-msb', mm), sub = $('#services-sub');
    if (sb && sub) sb.addEventListener('click', () => { sub.hidden = !sub.hidden; sb.setAttribute('aria-expanded', String(!sub.hidden)); });
  }

  /* Services menu (above 860px): opens on hover or click. A click keeps it open; a second click, Escape, or a click elsewhere closes it. */
  const dd = $('[data-dd]');
  if (dd) {
    const b = $('.hd-ddb', dd); let pinned = false, timer;
    dd.classList.add('dd-js');
    const set = open => { clearTimeout(timer); dd.classList.toggle('is-open', open); b.setAttribute('aria-expanded', String(open)); if (!open) pinned = false; };
    dd.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') set(true); });
    dd.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse' && !pinned) timer = setTimeout(() => set(false), 200); });
    b.addEventListener('click', () => { if (pinned) set(false); else { set(true); pinned = true; } });
    dd.addEventListener('focusout', e => { if (e.relatedTarget && !dd.contains(e.relatedTarget)) set(false); });
    addEventListener('keydown', e => { if (e.key === 'Escape' && dd.classList.contains('is-open')) { const inside = dd.contains(document.activeElement); set(false); if (inside) b.focus(); } });
    document.addEventListener('pointerdown', e => { if (!dd.contains(e.target)) set(false); });
    $$('a', dd).forEach(a => a.addEventListener('click', () => set(false)));
  }

  /* redesigned pages: sections fade up once when they scroll into view (the hidden state is added here, so the page works without JS) */
  if (document.body.classList.contains('cx') && 'IntersectionObserver' in window && !reduce) {
    document.documentElement.classList.add('cx-js');
    const io2 = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('cx-in'); io2.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    $$('main > section').forEach((sec, i) => { if (i === 0 || sec.hasAttribute('data-no-reveal') || sec.getBoundingClientRect().top < innerHeight) return; sec.classList.add('cx-reveal'); io2.observe(sec); }); /* sections already on screen stay visible */
  }

  /* home: steps 1-3 are a scroll story. One sticky panel swaps colour and illustration for the step in the middle of the screen, and each step's animation plays once.
     Without the script the steps simply stack, each with its own image. */
  const story = $('.st-wrap');
  if (story && 'IntersectionObserver' in window) {
    story.classList.add('st-js');
    const items = $$('.st-item', story), arts = $$('.st-art', story), dots = $$('.st-dot', story), fig = $('.st-fig', story);
    const tint = ['#E3EEFF', '#EFEAFF', '#FFF4C2'], played = [];
    const activate = i => {
      items.forEach((it, k) => it.classList.toggle('is-on', k === i));
      arts.forEach((a, k) => { a.classList.toggle('is-on', k === i); a.setAttribute('aria-hidden', String(k !== i)); });
      dots.forEach((d, k) => d.classList.toggle('is-on', k === i));
      if (fig) fig.style.backgroundColor = tint[i];
      if (!played[i] && !reduce) { played[i] = true; arts[i]?.classList.add('play'); }
    };
    const io3 = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) activate(items.indexOf(e.target)); }), { rootMargin: '-45% 0px -45% 0px' });
    items.forEach(it => io3.observe(it));
  }

  /* home: why an audit matters. The people who quit turn red, once, when the dots are on screen. Without JS or with reduced motion they are already red. */
  const why = $('[data-why]');
  if (why && 'IntersectionObserver' in window && !reduce) {
    why.classList.add('wy-js');
    const io5 = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { why.classList.add('play'); io5.disconnect(); } }), { threshold: .35 });
    io5.observe(why);
  }

  /* fintech page: five questions. One is open at a time; on wide screens its phone screen shows beside the list. Without JS every answer is open. */
  const mo = $('[data-moments]');
  if (mo) {
    const its = $$('.ff-ql>li', mo), stage = $('.ff-ph', mo);
    mo.classList.add('ff-js');
    its.forEach(li => { const c = $('img', li).cloneNode(); c.removeAttribute('loading'); c.alt = ''; stage.append(c); });
    const pics = $$('img', stage);
    const pick = i => its.forEach((li, k) => { const on = k === i; li.classList.toggle('is-on', on); pics[k].classList.toggle('is-on', on); $('button', li).setAttribute('aria-expanded', String(on)); });
    its.forEach((li, i) => $('button', li).addEventListener('click', () => pick(i)));
    pick(0);
  }

  /* home: the price folders stack while you scroll. A tab, or keyboard focus inside a covered folder, brings that folder back to the top. */
  const folders = $('.fo');
  if (folders) {
    const items = $$('.fo-i', folders);
    const show = i => {
      let y = folders.getBoundingClientRect().top + scrollY - 88;
      for (let k = 0; k < i; k++) y += items[k].offsetHeight + parseFloat(getComputedStyle(items[k + 1]).marginTop);
      scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
    };
    items.forEach((it, i) => {
      $('.fo-tab a', it).addEventListener('click', e => { e.preventDefault(); show(i); });
      it.addEventListener('focusin', e => { if (e.target.matches(':focus-visible') && getComputedStyle(it).position === 'sticky') show(i); });
    });
  }

  /* home: the final illustration plays once, when the green band reaches the middle of the screen */
  const fin = $('.fin');
  if (fin && 'IntersectionObserver' in window && !reduce) {
    fin.classList.add('fin-js');
    const io4 = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { fin.classList.add('play'); io4.disconnect(); } }), { rootMargin: '-45% 0px -45% 0px' });
    io4.observe(fin);
  }

  /* home: hero video. Loads the file for this screen size only when it is near, plays while at least 40% is on screen,
     and stays paused once the visitor presses Pause. With reduced motion the poster shows until Play is pressed. */
  const heroBox = $('[data-hv]');
  if (heroBox) {
    const v = $('video', heroBox), btn = $('.hv-btn', heroBox);
    let want = !reduce, seen = false;
    v.muted = true;
    const load = () => { if (!v.getAttribute('src')) v.src = matchMedia('(max-width:860px)').matches ? v.dataset.mobile : v.dataset.desktop; };
    const label = () => { const on = !v.paused; btn.setAttribute('aria-label', on ? 'Pause video' : 'Play video'); heroBox.classList.toggle('is-playing', on); };
    const sync = () => {
      if (want && seen) { load(); v.play().catch(label); } else v.pause();
    };
    v.addEventListener('playing', () => { heroBox.classList.add('is-ready'); label(); });
    v.addEventListener('pause', label);
    btn.hidden = false;
    btn.addEventListener('click', () => { want = v.paused; seen = true; sync(); });
    if ('IntersectionObserver' in window) {
      const near = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting) && want) { load(); near.disconnect(); } }, { rootMargin: '200px 0px' });
      near.observe(heroBox);
      new IntersectionObserver(es => { const e = es[es.length - 1]; seen = e.intersectionRatio >= 0.4; sync(); }, { threshold: [0, 0.4] }).observe(heroBox);
    }
  }

  /* home: "Price your quit point". Sliders and number inputs stay in sync; the spoken result updates 700ms after the last change. */
  const calc = $('.cx-calc');
  if (calc) {
    const rows = $$('.cx-field', calc).map(f => ({ num: $('input[type=number]', f), rng: $('input[type=range]', f) }));
    const [lost, pay, price] = rows;
    const big = $('[data-cx-total]', calc), note = $('[data-cx-note]', calc), live = $('[data-cx-live]', calc);
    const money = n => '$' + Math.round(n).toLocaleString('en-US');
    let t;
    const paint = r => r.rng.style.setProperty('--p', ((+r.rng.value - +r.rng.min) / (+r.rng.max - +r.rng.min) * 100) + '%');
    const calcNow = announce => {
      const u = +lost.num.value || 0, sh = +pay.num.value || 0, pr = +price.num.value || 0;
      const lc = u * sh / 100, total = lc * pr * 12;
      big.textContent = money(total);
      note.textContent = `${lc.toLocaleString('en-US', { maximumFractionDigits: 1 })} lost customers × ${money(pr)} × 12 months. An estimate, not a promise.`;
      if (announce) { clearTimeout(t); t = setTimeout(() => { live.textContent = `Estimated cost: ${money(total)} a year.`; }, 700); }
    };
    rows.forEach(r => {
      r.rng.addEventListener('input', () => { r.num.value = r.rng.value; paint(r); calcNow(true); });
      r.num.addEventListener('input', () => { const v = Math.max(0, Math.min(+r.num.max, +r.num.value || 0)); r.rng.value = Math.min(v, +r.rng.max); paint(r); calcNow(true); });
      paint(r);
    });
    calcNow(false);
  }

  /* free checklist: validation, honeypot, throttle, send , analytics hooks */
  /* analytics: GA4 behind Consent Mode v2. The tag is not loaded at all until the visitor accepts. */
  const cc = $('#cc'), GA = cc?.dataset.ga || '';
  let gaOn = false;
  const CK = 'sebs-consent';
  const getChoice = () => { try { return localStorage.getItem(CK); } catch (_) { return null; } };
  const setChoice = v => { try { localStorage.setItem(CK, v); } catch (_) {} };
  if (GA) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    gtag('consent', 'default', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
  }
  /* Microsoft Clarity: same rule as GA4, nothing loads until Accept */
  const CLARITY = cc?.dataset.clarity || '';
  let clOn = false;
  const startClarity = () => {
    if (!CLARITY || clOn) return;
    clOn = true;
    if (!window.clarity) {
      window.clarity = function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
      const sc = document.createElement('script'); sc.async = true; sc.src = 'https://www.clarity.ms/tag/' + CLARITY; document.head.appendChild(sc);
    } else window.clarity('start');
    window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' });
  };
  const stopClarity = () => {
    if (!CLARITY) return;
    if (clOn) { window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'denied' }); window.clarity('stop'); }
    clOn = false;
    ['_clck', '_clsk'].forEach(n => { document.cookie = n + '=; Max-Age=0; path=/'; document.cookie = n + '=; Max-Age=0; path=/; domain=.' + location.hostname.replace(/^www\./, ''); });
  };
  const startGA = () => {
    if (!GA || gaOn) return;
    gaOn = true;
    gtag('consent', 'update', { analytics_storage: 'granted' }); /* ads stay denied */
    const sc = document.createElement('script'); sc.async = true; sc.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA; document.head.appendChild(sc);
    gtag('js', new Date());
    gtag('config', GA, { allow_google_signals: false, allow_ad_personalization_signals: false, transport_type: 'beacon' });
  };
  const stopGA = () => {
    if (!GA) return;
    const was = gaOn; gaOn = false;
    if (was) gtag('consent', 'update', { analytics_storage: 'denied' });
    document.cookie.split(';').map(c => c.split('=')[0].trim()).filter(n => n === '_ga' || n.startsWith('_ga_')).forEach(n => { document.cookie = n + '=; Max-Age=0; path=/'; document.cookie = n + '=; Max-Age=0; path=/; domain=' + location.hostname; document.cookie = n + '=; Max-Age=0; path=/; domain=.' + location.hostname.replace(/^www\./, ''); });
  };
  const track = (name, params) => { if (gaOn) { try { gtag('event', name, params || {}); } catch (_) {} } }; /* never any personal data in params */
  if (cc) {
    const fixed = () => getComputedStyle(cc).position === 'fixed';
    const pad = () => { document.body.classList.toggle('has-cc', !cc.hidden && fixed()); document.body.style.setProperty('--cc-h', cc.offsetHeight + 'px'); };
    const hideBanner = () => { cc.hidden = true; cc.classList.remove('cc-pop'); document.documentElement.classList.remove('cc-need'); pad(); };
    const showBanner = pop => { cc.classList.toggle('cc-pop', !!pop); cc.hidden = false; pad(); if (pop) $('button', cc).focus(); };
    let opener = null;
    $$('[data-cc]', cc).forEach(b => b.addEventListener('click', () => {
      const v = b.dataset.cc; setChoice(v);
      if (v === 'granted') { startGA(); startClarity(); } else { stopGA(); stopClarity(); }
      hideBanner(); if (opener) { opener.focus(); opener = null; }
    }));
    document.addEventListener('click', e => { const o = e.target.closest('[data-cc-open]'); if (o) { opener = o; showBanner(true); } });
    addEventListener('resize', () => { if (!cc.hidden) pad(); });
    const c = getChoice();
    if (c === 'granted') { startGA(); startClarity(); } else if (c !== 'denied') showBanner(false);
  }
  /* events: generate_lead and checklist_download are called where they happen; these are delegated clicks */
  document.addEventListener('click', e => {
    const a = e.target.closest('a'); if (!a) return;
    if (a.dataset.sc) track('select_content', { content_type: 'checklist', location: a.dataset.sc });
    if (a.dataset.sample) track('select_content', { content_type: 'sample_report', location: a.dataset.sample });
    if (a.dataset.track === 'checklist_download') track('checklist_download');
    if ((a.getAttribute('href') || '').startsWith('mailto:hello@')) track('email_click');
    const href = a.getAttribute('href') || '';
    /* resource_download, booking_click, whatsapp_click (replace book_audit_click, book_call_click, sample_pdf_download). Params are labels only, never personal data. */
    const dl = href.match(/^\/downloads\/([^?#]+\.(pdf|xlsx|docx))$/i);
    if (dl) track('resource_download', { file_name: dl[1], file_extension: dl[2].toLowerCase(), link_url: href });
    if (a.dataset.ba || a.dataset.bc || /^book a free (20-minute )?call/i.test((a.textContent || '').trim())) track('booking_click', { button_location: a.dataset.ba || a.dataset.bc || 'link', destination: href.indexOf('/start/') === 0 ? 'start' : 'calendar' });
    if (/^https:\/\/wa\.me\//.test(href)) track('whatsapp_click', { button_location: a.closest('footer') ? 'footer' : (a.closest('.offer, .offer-link, [class*=cta]') ? 'cta' : 'page') });
  });
  const ck = $('[data-checklist]');
  if (ck) {
    const form = $('.ck-form', ck), input = $('#ck-email', ck), err = $('#ck-err', ck), fail = $('#ck-fail', ck), done = $('.ck-done', ck), btn = $('button[type=submit]', ck), btxt = $('.ck-bt', btn), sub = $('#ck-sub', ck), hp = $('[name=company_url]', ck);
    const ok = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
    const showErr = bad => { err.hidden = !bad; input.setAttribute('aria-invalid', String(bad)); };
    const note = $('.ck-done-n', done), title = $('.ck-done-t', done);
    const finish = msg => { form.hidden = true; note.textContent = msg || ''; note.hidden = !msg; done.hidden = false; title.focus(); };
    input.addEventListener('input', () => { if (!err.hidden && ok(input.value)) showErr(false); fail.hidden = true; });
    input.addEventListener('blur', () => { if (input.value.trim() && !ok(input.value)) showErr(true); });
    const sent = () => 'Thanks, you’re on the list.';
    const again = email => `You’re already on the list, ${email}. Download it again below.`;
    form.addEventListener('submit', async e => {
      e.preventDefault();
      if (!ok(input.value)) { showErr(true); input.focus(); return; }
      showErr(false); fail.hidden = true;
      const email = input.value.trim(), endpoint = form.dataset.endpoint;
      if (hp.value) { finish(endpoint ? sent() : ''); return; } /* bots: pretend success, send nothing */
      let last = 0, lastEmail = ''; try { last = +localStorage.getItem('ckLast') || 0; lastEmail = localStorage.getItem('ckEmail') || ''; } catch (_) {}
      if (lastEmail === email.toLowerCase() && Date.now() - last < 600000) { finish(again(email)); return; } /* repeat submit: no error, no second email */
      if (!endpoint) { finish(''); return; } /* no email service connected yet: give the PDF, claim no email */
      btn.disabled = true; btn.classList.add('is-busy'); btxt.textContent = 'Sending…';
      try {
        const r = await fetch(endpoint, { method: 'POST', headers: { Accept: 'application/json' }, body: new URLSearchParams({ email, subscribe: String(sub.checked), source: 'checklist', tag: 'checklist-pdf' }) });
        if (!r.ok) throw new Error(String(r.status));
        try { localStorage.setItem('ckLast', String(Date.now())); localStorage.setItem('ckEmail', email.toLowerCase()); } catch (_) {}
        track('checklist_signup', { subscribe: sub.checked });
        finish(sent());
      } catch (_) {
        btn.disabled = false; btn.classList.remove('is-busy'); btxt.textContent = 'Get the checklist'; fail.hidden = false;
      }
    });
  }

  /* hero "Get the free checklist": smooth scroll, then put the cursor in the email field */
  $$('[data-ck-focus]').forEach(a => a.addEventListener('click', e => {
    const t = $(a.getAttribute('href')); if (!t) return;
    e.preventDefault();
    t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    try { history.replaceState(null, '', a.getAttribute('href')); } catch (_) {}
    const f = $('#ck-email'); let done = false;
    const go = () => { if (done) return; done = true; if (f && !f.closest('[hidden]')) f.focus({ preventScroll: true }); };
    if ('onscrollend' in window && !reduce) { addEventListener('scrollend', go, { once: true }); setTimeout(go, 1200); } else setTimeout(go, reduce ? 0 : 700);
  }));

  /* /guides/ topic chips: filter without reloading (without JS everything stays visible) */
  const chips = $('.gx-chips');
  if (chips) {
    chips.hidden = false;
    const groups = $$('.gx-group'), start = $('#gx-start'), status = $('#gx-status');
    $$('.gx-chip', chips).forEach(b => b.addEventListener('click', () => {
      const f = b.dataset.filter;
      $$('.gx-chip', chips).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      if (start) start.hidden = f !== 'all';
      let n = 0; groups.forEach(g => { const on = f === 'all' || g.dataset.topic === f; g.hidden = !on; if (on) n += $$('.gc', g).length; });
      if (status) status.textContent = f === 'all' ? '' : `Showing ${n} ${n === 1 ? 'guide' : 'guides'}`;
    }));
  }

  /* guide pages: highlight the current section in the table of contents while scrolling */
  const gd = $('[data-gd]');
  if (gd && 'IntersectionObserver' in window) {
    const heads = $$('.gd-body .cp-h2[id]'), links = $$('.gd-toc a, .gd-toc-m a', gd);
    const mark = id => links.forEach(a => { if (a.getAttribute('href') === '#' + id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    const io = new IntersectionObserver(es => { const v = es.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]; if (v) mark(v.target.id); }, { rootMargin: '-90px 0px -65% 0px' });
    heads.forEach(h => io.observe(h));
    $$('.gd-toc-m a', gd).forEach(a => a.addEventListener('click', () => { const d = a.closest('details'); if (d) d.open = false; }));
  }


  /* FAQ accordion: one open at a time */
  $$('[data-accordion]').forEach(acc => {
    const items = $$('.faq-item', acc);
    items.forEach(it => $('.faq-q', it).addEventListener('click', () => {
      const q = $('.faq-q', it), before = q.getBoundingClientRect().top;
      /* keep the tapped question where the finger is while the item above collapses (iOS has no scroll anchoring) */
      if (!reduce) { const t0 = performance.now(); const hold = () => { scrollBy(0, q.getBoundingClientRect().top - before); if (performance.now() - t0 < 420) requestAnimationFrame(hold); }; requestAnimationFrame(hold); }
      const open = !it.classList.contains('is-open');
      items.forEach(o => { o.classList.remove('is-open'); $('.faq-q', o).setAttribute('aria-expanded', 'false'); });
      if (open) { it.classList.add('is-open'); $('.faq-q', it).setAttribute('aria-expanded', 'true'); }
    }));
  });

  /* Funnel card: Before/After toggle; auto-play Before -> After on first view */
  $$('[data-funnel]').forEach(card => {
    const rows = $$('.fc-row', card), btns = $$('.toggle button', card);
    const strong = $('.result strong', card), small = $('.result small', card);
    const set = view => {
      card.dataset.view = view;
      rows.forEach(r => {
        const v = +r.dataset[view === 'after' ? 'a' : 'b'];
        r.style.setProperty('--w', v / 100); $('b', r).textContent = v + '%';
      });
      btns.forEach(b => b.setAttribute('aria-checked', String(b.dataset.set === view)));
      strong.textContent = view === 'after' ? '+35 pts' : '31%';
      small.textContent = view === 'after' ? 'completion' : 'completion today';
    };
    set('before');
    btns.forEach(b => b.addEventListener('click', () => { card.dataset.played = '1'; set(b.dataset.set); }));
    const chip = $('[data-kyc]');
    const seq = () => {
      if (reduce) { set('after'); chip?.classList.add('is-in'); return; }
      setTimeout(() => { if (!card.dataset.played) { set('after'); setTimeout(() => chip?.classList.add('is-in'), 450); } }, 1400);
    };
    if (reduce) { set('after'); chip?.classList.add('is-in'); }
    else if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { io.disconnect(); seq(); } }, { threshold: .4 }); io.observe(card);
    } else seq();
  });

  /* Hero visual: scale the 584x520 composition to its column between 1024 and 1439 */
  const hv = $('.hero-visual');
  if (hv) {
    const fit = () => {
      if (innerWidth < 1024) { hv.style.removeProperty('--k'); hv.style.removeProperty('height'); return; }
      const k = Math.min(1, hv.clientWidth / 584);
      hv.style.setProperty('--k', k); hv.style.height = Math.round(520 * k) + 'px';
    };
    fit(); addEventListener('resize', fit);
  }

  /* Hero stepper: Step 1 -> Step 2 -> Done on load */
  $$('[data-stepper]').forEach(s => {
    const steps = $$('.step', s), rails = $$('.rail', s), names = $$('.step-names span', s);
    const show = n => { // n: 0,1,2 active index; 3 = all done
      steps.forEach((st, i) => { st.classList.toggle('is-done', i < n); st.classList.toggle('is-active', i === n); });
      rails.forEach((r, i) => r.classList.toggle('is-filled', i < n));
      names.forEach((nm, i) => nm.style.color = i <= n ? 'var(--primitive-ink-900)' : '');
    };
    show(0);
    if (reduce) show(3);
    else { setTimeout(() => show(1), 700); setTimeout(() => show(3), 1500); }
  });

  /* On-view animations: leak chart, timeline comparison, score ring, process timeline */
  const once = (el, fn, th = .4) => {
    if (!el) return;
    if (reduce || !('IntersectionObserver' in window)) return fn(true);
    const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { io.disconnect(); fn(false); } }, { threshold: th }); io.observe(el);
  };
  $$('[data-leak]').forEach(el => {
    const bars = $$('.lt i', el), labels = $$('.leak-row b', el);
    if (!reduce) { bars.forEach(b => { b.dataset.w = b.style.getPropertyValue('--w'); b.style.setProperty('--w', .0273); b.style.transitionDelay = ''; }); labels.forEach(l => l.style.opacity = 0); }
    once(el, instant => {
      bars.forEach((b, i) => { b.style.transitionDelay = instant ? '0ms' : i * 80 + 'ms'; b.style.setProperty('--w', b.dataset.w || b.style.getPropertyValue('--w')); });
      labels.forEach(l => { l.style.transition = 'opacity 300ms ease-out 450ms'; l.style.opacity = 1; });
    });
  });
  $$('[data-bars]').forEach(el => {
    const bars = $$('.tl-track i', el);
    if (!reduce) bars.forEach(b => { b.dataset.w = b.style.getPropertyValue('--w'); b.style.setProperty('--w', 0); });
    once(el, () => bars.forEach((b, i) => { b.style.transitionDelay = i * 80 + 'ms'; b.style.setProperty('--w', b.dataset.w); }));
  });
  $$('[data-score]').forEach(el => {
    const target = +el.dataset.score, fill = $('.ring-fill', el), num = $('.ring-num', el), C = 383.3;
    const set = v => { fill.style.strokeDashoffset = C * (1 - v / 100); num.textContent = Math.round(v); };
    if (reduce) { fill.style.transition = 'none'; return set(target); }
    once(el, () => {
      const t0 = performance.now(), D = 900;
      fill.style.strokeDashoffset = C * (1 - target / 100);
      const tick = t => { const p = Math.min(1, (t - t0) / D); num.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    });
  });
  $$('[data-timeline]').forEach(el => {
    const steps = $$('.tl-step', el);
    if (reduce) { steps.forEach(s => s.classList.add('is-done')); el.style.setProperty('--p', 1); return; }
    steps.forEach((s, i) => i && s.classList.remove('is-done'));
    once(el, () => steps.forEach((s, i) => setTimeout(() => { s.classList.add('is-done'); el.style.setProperty('--p', i === steps.length - 1 ? 1 : (i + 1) / (steps.length - 1) * .98 + .02); }, i * 180)), .3);
  });

  /* Industries carousel: arrows scroll one card; hide at ends */
  $$('.ind-carousel').forEach(c => {
    const prev = $('.arrow-prev'), next = $('.arrow-next');
    const step = () => (c.querySelector('li')?.getBoundingClientRect().width || 460) + 24;
    const upd = () => { if (!prev) return; prev.disabled = c.scrollLeft <= 4; next.disabled = c.scrollLeft + c.clientWidth >= c.scrollWidth - 4; };
    prev?.addEventListener('click', () => c.scrollBy({ left: -step(), behavior: reduce ? 'auto' : 'smooth' }));
    next?.addEventListener('click', () => c.scrollBy({ left: step(), behavior: reduce ? 'auto' : 'smooth' }));
    c.addEventListener('scroll', upd, { passive: true }); upd(); addEventListener('resize', upd);
    c.addEventListener('keydown', e => { if (e.key === 'ArrowRight') next?.click(); if (e.key === 'ArrowLeft') prev?.click(); });
  });

  /* Work filter tabs: tablist, arrow keys, URL deep-links (/work/[industry]) with 250ms fade */
  $$('.filters').forEach(tl => {
    const tabs = $$('[role="tab"]', tl), grid = $('.work-grid'), items = $$('.work-grid>li');
    const apply = (f, push) => {
      const run = () => {
        tabs.forEach(o => { const on = o.dataset.filter === f; o.setAttribute('aria-selected', String(on)); o.tabIndex = on ? 0 : -1; });
        items.forEach(c => c.hidden = !(f === 'all' || c.dataset.cat === f));
        grid.classList.remove('is-fading');
      };
      if (push) history.pushState({ f }, '', BASE + (f === 'all' ? '/work/' : `/work/${f}/`));
      if (reduce) run(); else { grid.classList.add('is-fading'); setTimeout(run, 250); }
    };
    tabs.forEach(t => t.addEventListener('click', e => { e.preventDefault(); apply(t.dataset.filter, true); }));
    tl.addEventListener('keydown', e => {
      const i = tabs.indexOf(document.activeElement); if (i < 0 || !['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
      const n = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length]; n.focus(); apply(n.dataset.filter, true);
    });
    addEventListener('popstate', () => { const m = location.pathname.slice(BASE.length).match(/^\/work\/([\w-]+)\/?$/); apply(m && tabs.some(t => t.dataset.filter === m[1]) ? m[1] : 'all', false); });
  });

  /* Case-study key screens: lightbox (Esc closes, focus returns) */
  $$('[data-lightbox]').forEach(b => b.addEventListener('click', () => {
    const im = $('img', b); if (!im) return;
    const box = document.createElement('div'); box.className = 'lightbox'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', im.alt);
    const big = new Image(); big.src = im.src; big.alt = im.alt;
    const close = document.createElement('button'); close.type = 'button'; close.setAttribute('aria-label', 'Close'); close.textContent = '✕';
    const done = () => { box.remove(); document.removeEventListener('keydown', onKey); b.focus(); };
    const onKey = e => { if (e.key === 'Escape') done(); };
    close.addEventListener('click', done); box.addEventListener('click', e => { if (e.target === box) done(); });
    box.append(big, close); document.body.append(box); close.focus(); document.addEventListener('keydown', onKey);
  }));


  /* short intake form: validate inline, then post to the request endpoint */
  const intake = $('#intake');
  if (intake) {
    const card = $('#intake-card');
    if (new URLSearchParams(location.search).get('need') === 'teardown') {
      intake.querySelector('input[name=service][value="Free 3-point teardown"]').checked = true;
      /* people who come for the free teardown see that promise, not the call */
      const sc = document.querySelector('.start-copy');
      if (sc) {
        sc.querySelector('.eyebrow-g').textContent = 'Free 3-point teardown';
        sc.querySelector('h1').textContent = 'Send your sign-up link.';
        sc.querySelector('.start-time').textContent = 'Free. No call needed.';
        sc.querySelector('.t-lg').textContent = 'I’ll go through your sign-up as a new user, mark 3 problems on your own screens and email them to you.';
        ['3 marked screenshots on one page', 'In your inbox within 2 working days', 'From me, not a bot. No sales call unless you ask for one'].forEach((s, i) => { const li = sc.querySelectorAll('.start-list li')[i]; if (li) li.lastChild.textContent = s; });
      }
    }
    if (new URLSearchParams(location.search).get('need') === 'consulting') {
      intake.querySelector('input[name=service][value="UX consulting session"]').checked = true;
      const sc = document.querySelector('.start-copy');
      if (sc) {
        sc.querySelector('.eyebrow-g').textContent = 'UX consulting session';
        sc.querySelector('h1').textContent = 'What’s the one problem?';
        sc.querySelector('.start-time').textContent = '$190. 90 minutes, live, on your product.';
        sc.querySelector('.t-lg').textContent = 'Tell me the problem in one line. I’ll reply within 24 hours with times for your session.';
        ['Your 3 most important fixes', 'A one-page summary the next working day', '$190 off if you book an audit within 30 days'].forEach((s, i) => { const li = sc.querySelectorAll('.start-list li')[i]; if (li) li.lastChild.textContent = s; });
      }
    }
    const val = {
      name: f => f.value.trim().length > 1,
      email: f => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.value.trim()),
      site: f => f.value.trim().length > 2,
      service: () => !!intake.querySelector('input[name=service]:checked'),
    };
    const field = k => k === 'service' ? intake.querySelector('fieldset.field') : intake.elements[k].closest('.field');
    const check = k => {
      const ok = val[k](k === 'service' ? null : intake.elements[k]), box = field(k);
      box.toggleAttribute('data-invalid', !ok);
      if (k !== 'service') intake.elements[k].setAttribute('aria-invalid', String(!ok));
      return ok;
    };
    Object.keys(val).filter(k => k !== 'service').forEach(k => intake.elements[k].addEventListener('blur', () => { if (intake.elements[k].value) check(k); }));
    intake.querySelectorAll('input[name=service]').forEach(r => r.addEventListener('change', () => check('service')));
    const fail = $('#intake-fail'), sbtn = $('button[type=submit]', intake), sbt = $('.ck-bt', sbtn);
    intake.addEventListener('submit', async e => {
      e.preventDefault();
      fail.hidden = true;
      const bad = Object.keys(val).filter(k => !check(k));
      if (bad.length) { const f = bad[0] === 'service' ? intake.querySelector('input[name=service]') : intake.elements[bad[0]]; f.focus(); return; }
      const d = Object.fromEntries(new FormData(intake)), endpoint = intake.dataset.endpoint;
      sbtn.disabled = true; sbtn.classList.add('is-busy'); sbt.textContent = 'Sending…';
      try {
        if (!endpoint) throw new Error('no endpoint');
        const r = await fetch(endpoint, { method: 'POST', headers: { Accept: 'application/json' }, body: new URLSearchParams({ name: d.name.trim(), email: d.email.trim(), product: d.site.trim(), service: d.service, notes: (d.msg || '').trim() }) });
        if (!r.ok) throw new Error(String(r.status));
        track('generate_lead', { form_name: 'project_request', service: d.service }); /* service is a menu choice, never personal data */
        $('#done-msg', card).textContent = d.service === 'Free 3-point teardown'
          ? `Got it, ${d.name.trim()}. I’ll reply within 2 working days with 3 marked screenshots and the fixes.`
          : `Got it, ${d.name.trim()}. I’ll reply within 24 hours with a time for your free 20-minute call.`;
        card.classList.add('is-done'); $('.form-done', card).focus();
      } catch (_) {
        sbtn.disabled = false; sbtn.classList.remove('is-busy'); sbt.textContent = 'Send request'; fail.hidden = false;
      }
    });
  }

  /* smooth in-page anchors with reduced-motion fallback handled by CSS */
})();
