'use strict';
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const h = (tag, props, ...kids) => {
    const e = document.createElement(tag);
    for (const k in (props || {})) {
      const v = props[k];
      if (v == null || v === false) continue;
      if (k === 'class') e.className = v;
      else if (k === 'text') e.textContent = v;
      else if (k === 'style') e.style.cssText = v;
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? '' : v);
    }
    kids.flat().forEach(c => { if (c == null || c === false) return; e.append(c.nodeType ? c : document.createTextNode(c)); });
    return e;
  };
  const svgEl = (markup, attrs = '') => { const t = document.createElement('template'); t.innerHTML = `<svg ${attrs}>${markup}</svg>`; return t.content.firstChild; };
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const pad = n => String(n).padStart(2, '0');
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* storage may be unavailable */ } }
  };

  const S = {
    lang: store.get('am-lang2') === 'ar' ? 'ar' : 'en',
    impOrg: 'all', skG: 'all', wTheme: 'all', cCat: 'all',
    cAud: 'project', fName: '', fContact: '', fMsg: '',
    open: { kw: true }
  };
  const L = o => (o == null ? '' : typeof o === 'string' ? o : o[S.lang]);
  const T = (k, v) => {
    let s = UI[k] ? UI[k][S.lang] : k;
    if (v) for (const x in v) s = s.replace('{' + x + '}', v[x]);
    return s;
  };
  const isAr = () => S.lang === 'ar';
  const fmt = (n, d = 0) => n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
  const ymFmt = () => new Intl.DateTimeFormat(isAr() ? 'ar-u-ca-gregory-nu-latn' : 'en', { month: 'short', year: 'numeric' });
  const fmtYM = (y, m) => ymFmt().format(new Date(y, m - 1, 1));
  const NOW = new Date(), NY = NOW.getFullYear(), NM = NOW.getMonth() + 1;

  function durText(mo) {
    const y = Math.floor(mo / 12), m = mo % 12, out = [];
    if (isAr()) {
      if (y) out.push(y === 1 ? 'سنة' : y === 2 ? 'سنتان' : y <= 10 ? y + ' سنوات' : y + ' سنة');
      if (m) out.push(m === 1 ? 'شهر' : m === 2 ? 'شهران' : m <= 10 ? m + ' أشهر' : m + ' شهراً');
      return out.join(' و');
    }
    if (y) out.push(y + (y === 1 ? ' year' : ' years'));
    if (m) out.push(m + (m === 1 ? ' month' : ' months'));
    return out.join(' ');
  }
  const monthsBetween = r => { const e = r.e || [NY, NM]; return (e[0] * 12 + e[1]) - (r.s[0] * 12 + r.s[1]) + 1; };

  const ICONS = {
    wire: '<rect x="3" y="4" width="18" height="16" rx="2" stroke-dasharray="3 2.2"/><path d="M3 9h18M9 9v11"/>',
    shapes: '<circle cx="8" cy="8" r="4.5"/><rect x="12" y="12" width="8.5" height="8.5" rx="1.5"/><path d="M15.5 3l4 6.5h-8z"/>',
    story: '<path d="M4 18l5-6 4 3 7-9"/><path d="M4 4h7M4 7.5h4"/><circle cx="20" cy="6" r="1.6"/>',
    chart: '<path d="M5 20v-7M12 20V5M19 20v-10M3 20h18"/>',
    flow: '<rect x="3" y="3" width="7" height="6" rx="1.5"/><rect x="14" y="15" width="7" height="6" rx="1.5"/><path d="M10 6h4a3 3 0 013 3v6"/>',
    gear: '<path d="M4 6h8M16 6h4M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="14" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
    db: '<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
    sheet: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 9h16M4 15h16M10 3v18"/>',
    board: '<rect x="3" y="4" width="5" height="16" rx="1.5"/><rect x="10" y="4" width="5" height="10" rx="1.5"/><rect x="17" y="4" width="4" height="6" rx="1.5"/>',
    work: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2M3 13h18"/>',
    cert: '<circle cx="12" cy="9" r="5"/><path d="M9 13.5L8 21l4-2 4 2-1-7.5"/>',
    proj: '<rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="8" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/><rect x="13" y="13" width="8" height="8" rx="1.5"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>',
    wa: '<path d="M3 21l1.6-5A8.5 8.5 0 1112 20.5a8.4 8.4 0 01-4-1L3 21z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8c-1-.4-2-1.4-2.4-2.4l.8-1-1-2L9 9.5z"/>',
    li: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2.5 2.5 0 015 0v4M12 10v7"/>',
    cv: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
    chev: '<path d="M6 9l6 6 6-6"/>',
    dl: '<path d="M12 4v11M7.5 11L12 15.5 16.5 11M5 20h14"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    pin: '<path d="M12 21s-6-5.6-6-11a6 6 0 0112 0c0 5.4-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/>',
    filter: '<path d="M4 5h16l-6 7.5V19l-4 2v-8.5z"/>',
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.8 2.8L16.5 9.5"/>',
    fx: '<path d="M10 4.5c-2 0-2.7 1.2-3 3L5 20"/><path d="M4 10h6"/><path d="M13 10l6 8M19 10l-6 8"/>',
    nodes: '<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="M7.2 8.3l3.6 7.4M16.8 8.3l-3.6 7.4M8.5 6h7"/>',
    pie: '<path d="M11 4a8 8 0 108 9h-8z"/><path d="M14 2.6A8 8 0 0121.4 10H14z"/>',
    gauge: '<path d="M4 17a8 8 0 1116 0"/><path d="M12 17l4-5"/><circle cx="12" cy="17" r="1.3"/>',
    doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h4"/>',
    spark: '<path d="M11 3l1.8 5.2L18 10l-5.2 1.8L11 17l-1.8-5.2L4 10l5.2-1.8z"/><path d="M19 15l.7 1.8 1.8.7-1.8.7L19 20l-.7-1.8-1.8-.7 1.8-.7z"/>',
    clip: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h3"/>',
    cycle: '<path d="M20 11a8 8 0 00-14.3-4.6M4 13a8 8 0 0014.3 4.6"/><path d="M5 3v4h4M19 21v-4h-4"/>',
    bolt: '<path d="M13 3L5 13.5h6L10 21l8-10.5h-6z"/>',
    link: '<path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1"/>',
    shield: '<path d="M12 3l7 3v5c0 4.6-3 8.3-7 10-4-1.7-7-5.4-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
    archive: '<rect x="3" y="4" width="18" height="5" rx="1.5"/><path d="M5 9v10a1 1 0 001 1h12a1 1 0 001-1V9M10 13h4"/>',
    loop: '<path d="M4 12a8 8 0 0113.7-5.6L20 9"/><path d="M20 4v5h-5"/><path d="M20 12a8 8 0 01-13.7 5.6L4 15"/><path d="M4 20v-5h5"/>',
    code: '<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
    pen: '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>',
    palette: '<path d="M12 3a9 9 0 100 18c1.4 0 2-1 2-2s-1-1.5-1-2.5 1-1.5 2-1.5h2a4 4 0 004-4c0-4.4-4-8-9-8z"/><circle cx="7.5" cy="11" r="1.2"/><circle cx="10" cy="7" r="1.2"/><circle cx="15" cy="7" r="1.2"/>',
    cloud: '<path d="M7 18h10a4 4 0 00.6-8 6 6 0 00-11.4 1.5A3.3 3.3 0 007 18z"/>',
    bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 00-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0012 3z"/>',
    coins: '<ellipse cx="9" cy="7" rx="6" ry="3"/><path d="M3 7v5c0 1.7 2.7 3 6 3s6-1.3 6-3V7"/><path d="M9 15v2c0 1.7 2.7 3 6 3s6-1.3 6-3v-5c0-1.7-2.7-3-6-3"/>',
    users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.2c2.8.3 5 2.6 5 5.8"/>',
    medal: '<circle cx="12" cy="14" r="6"/><path d="M8.5 9.2L6 3h4l2 4 2-4h4l-2.5 6.2"/><path d="M12 11.5l.9 1.8 2 .3-1.4 1.4.3 2-1.8-.9-1.8.9.3-2-1.4-1.4 2-.3z"/>',
    cap: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5M22 9v6"/>',
    layout: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11"/>',
    cursor: '<path d="M5 3l14 7-6 2-2 6z"/>',
    report: '<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4"/><circle cx="10.5" cy="12.5" r="2.5"/><path d="M10.5 10v2.5h2.5M15 11h1.5M15 14h1.5M9 18h7"/>',
    film: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 5v14M17 5v14M3 9h4M3 15h4M17 9h4M17 15h4"/><path d="M10.5 10l3.5 2-3.5 2z"/>',
    decide: '<path d="M12 21v-7"/><path d="M12 14L6.5 8.5M12 14l5.5-5.5"/><path d="M4 6.5V9h2.5M20 6.5V9h-2.5"/><circle cx="12" cy="4.5" r="1.5"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 00-1-1H5a1 1 0 00-1 1v10a1 1 0 001 1h3"/>'
  };
  const ico = (n, cls = 'ico') => { const s = h('span', { class: cls, 'aria-hidden': 'true' }); s.innerHTML = '<svg viewBox="0 0 24 24">' + ICONS[n] + '</svg>'; return s; };

  /* ---------- content manager layer ---------- */
  const UI0 = JSON.parse(JSON.stringify(UI));
  const ME0 = Object.assign({}, ME);
  let WORK = WORK0.slice();
  let SERVICES_V = SERVICES.map((s, i) => Object.assign({ i }, s));
  const blankCfg = () => ({ v: 1, sec: [], off: [], wk: [], woff: [], tx: {}, wt: {}, sv: {}, ct: {}, photo: true });
  let CFG = blankCfg();
  const CAP = { db: null, dl: null, owner: false };
  const cap = async name => { try { return window.claude && claude.use ? await claude.use(name) : null; } catch (e) { return null; } };
  const pick = (o, base, k) => (o && o[k] != null && o[k] !== '' ? o[k] : base[k]);

  function applyCfg() {
    for (const k in UI0) UI[k] = UI0[k];
    for (const k in CFG.tx) if (UI0[k]) UI[k] = { ar: pick(CFG.tx[k], UI0[k], 'ar'), en: pick(CFG.tx[k], UI0[k], 'en') };
    Object.assign(ME, ME0, CFG.ct);
    const ids = WORK0.map(w => w.id);
    const order = [...CFG.wk.filter(id => ids.includes(id)), ...ids.filter(id => !CFG.wk.includes(id))];
    WORK = order.map(id => WORK0.find(w => w.id === id)).filter(w => !CFG.woff.includes(w.id)).map(w => {
      const o = CFG.wt[w.id];
      return o ? Object.assign({}, w, { t: { ar: pick(o.t, w.t, 'ar'), en: pick(o.t, w.t, 'en') }, d: { ar: pick(o.d, w.d, 'ar'), en: pick(o.d, w.d, 'en') } }) : w;
    });
    SERVICES_V = SERVICES.map((s, i) => {
      const o = CFG.sv[i] || {};
      return { i, ic: s.ic, msg: s.msg, off: !!o.off, t: { ar: pick(o.t, s.t, 'ar'), en: pick(o.t, s.t, 'en') }, d: { ar: pick(o.d, s.d, 'ar'), en: pick(o.d, s.d, 'en') } };
    }).filter(s => !s.off);
    const showPhoto = CFG.photo !== false;
    $('#heroPhoto').hidden = !showPhoto; $('#top').classList.toggle('no-photo', !showPhoto);
    const main = $('#main'), menu = $('#menu');
    const ord = [...CFG.sec.filter(id => SECTIONS.includes(id)), ...SECTIONS.filter(id => !CFG.sec.includes(id))];
    ord.forEach(id => {
      const el = $('#' + id), a = $(`a[data-nav="${id}"]`, menu), off = CFG.off.includes(id);
      main.append(el); menu.append(a); el.hidden = off; a.hidden = off;
    });
  }
  async function loadCfg() {
    let raw = store.get('am-cfg');
    CAP.db = await cap('db');
    if (CAP.db) {
      try {
        const snap = await Promise.race([CAP.db.doc('site/content').get(), new Promise((_, no) => setTimeout(() => no(new Error('timeout')), 8000))]);
        if (snap && snap.exists && snap.data().json) raw = snap.data().json;
      } catch (e) { /* keep the device copy */ }
    }
    if (raw) { try { CFG = Object.assign(blankCfg(), JSON.parse(raw)); } catch (e) { /* ignore a broken copy */ } }
  }
  let saving = Promise.resolve();
  function saveCfg() {
    const json = JSON.stringify(CFG);
    store.set('am-cfg', json);
    if (!CAP.db) return Promise.resolve('local');
    saving = saving.then(() => CAP.db.doc('site/content').set({ v: 1, json, t: Date.now() })).then(() => 'db', () => 'local');
    return saving;
  }

  /* ---------- reveal and counters ---------- */
  function animateCount(el) {
    const to = +el.dataset.to, dec = +(el.dataset.dec || 0);
    if (reduce) { el.textContent = fmt(to, dec); return; }
    const t0 = performance.now(), D = 1500;
    const step = t => {
      const p = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(to * e, dec);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  const io = new IntersectionObserver(es => {
    es.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      el.classList.add('in');
      $$('.count', el).forEach(animateCount);
      io.unobserve(el);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  function watch(r = document) {
    $$('.rv,.nt,.tl-item,.sdiv', r).forEach(el => {
      if (el.dataset.w) return;
      el.dataset.w = '1';
      if (reduce) { el.classList.add('in'); $$('.count', el).forEach(animateCount); } else io.observe(el);
    });
  }

  /* text that assembles itself as it scrolls into view: words in Arabic (letters must stay joined), letters in English */
  function splitText(el) {
    const txt = el.textContent.trim();
    el.textContent = '';
    el.append(h('span', { class: 'vh', text: txt }));
    const box = h('span', { 'aria-hidden': 'true' });
    let i = 0;
    const words = txt.split(/\s+/);
    words.forEach((w, wi) => {
      if (isAr()) box.append(h('span', { class: 'u', style: `--i:${i++}`, text: w }));
      else box.append(h('span', { class: 'ww' }, [...w].map(ch => h('span', { class: 'u', style: `--i:${i++}`, text: ch }))));
      if (wi < words.length - 1) box.append(' ');
    });
    el.style.setProperty('--n', i);
    el.append(box);
  }
  function sweepText(el) {
    const txt = el.textContent.trim();
    el.textContent = '';
    const words = txt.split(/\s+/);
    words.forEach((w, i) => { el.append(h('span', { class: 'w', style: `--i:${i}`, text: w })); if (i < words.length - 1) el.append(' '); });
    el.style.setProperty('--n', words.length);
  }

  /* ---------- static text ---------- */
  function applyStatic() {
    root.lang = S.lang; root.dir = isAr() ? 'rtl' : 'ltr';
    document.title = isAr() ? 'ملف أعمال أنس محروس' : 'Anas Mahrous Portfolio';
    $$('[data-i18n]').forEach(el => { el.textContent = T(el.dataset.i18n); });
    $$('[data-i18n-attr]').forEach(el => {
      el.dataset.i18nAttr.split(';').forEach(p => { const [a, k] = p.split(':'); el.setAttribute(a, T(k)); });
    });
    $('#langLabel').textContent = isAr() ? 'EN' : 'ع';
    $('#footTxt').textContent = T('foot');
    $$('.split').forEach(splitText);
    $$('.sweep').forEach(sweepText);
    renderName();
  }

  /* ---------- hero ---------- */
  function renderName() {
    const el = $('#heroName'); el.textContent = '';
    T('name').split(' ').forEach((w, i, a) => {
      el.append(h('span', { class: 'nw' }, h('span', { style: `--i:${i}`, text: w })));
      if (i < a.length - 1) el.append(' ');
    });
  }
  let typedTimer;
  function startTyped() {
    clearTimeout(typedTimer);
    const el = $('#typed'), arr = TYPED[S.lang];
    el.setAttribute('aria-hidden', 'true');
    let sr = $('#typedSr');
    if (!sr) { sr = h('span', { class: 'vh', id: 'typedSr' }); el.after(sr); }
    sr.textContent = arr.join('، ');
    if (reduce) { el.textContent = arr[0]; return; }
    let i = 0, j = 0, del = false;
    (function tick() {
      const w = arr[i];
      if (!del) {
        j++; el.textContent = w.slice(0, j);
        if (j === w.length) { del = true; typedTimer = setTimeout(tick, 1900); return; }
        typedTimer = setTimeout(tick, 62);
      } else {
        j--; el.textContent = w.slice(0, j);
        if (j === 0) { del = false; i = (i + 1) % arr.length; typedTimer = setTimeout(tick, 320); return; }
        typedTimer = setTimeout(tick, 28);
      }
    })();
  }
  const socialLinks = cls => [
    h('a', { class: cls, href: ME.li, target: '_blank', rel: 'noopener', 'aria-label': T('ct_li') }, ico('li', '')),
    h('a', { class: cls, href: 'https://wa.me/' + ME.wa, target: '_blank', rel: 'noopener', 'aria-label': T('ct_wa') }, ico('wa', '')),
    h('a', { class: cls, href: 'mailto:' + ME.email, 'aria-label': T('ct_email') + ': ' + ME.email }, ico('mail', '')),
    h('button', { class: cls, type: 'button', 'aria-label': T('ct_phone') + ': ' + ME.phone + '. ' + T('ct_phone_sub'), onclick: () => copyText(ME.phone) }, ico('phone', ''))
  ];
  function renderHero() {
    const s = $('#heroSocial'); s.textContent = ''; s.append(...socialLinks('soc'));
  }

  /* ---------- about ---------- */
  function renderAbout() {
    const f = $('#facts'); f.textContent = '';
    FACTS.forEach((x, i) => f.append(h('div', { class: 'fact rv', style: `--d:${i * 80}ms` },
      h('small', { text: L(x.k) }), h('b', { text: L(x.v) }), x.s ? h('span', { text: L(x.s) }) : null)));
    watch(f);
  }

  /* ---------- scroll story ---------- */
  const CHART = [18, 26, 22, 34, 31, 44, 40, 52, 58, 55, 68, 74, 71, 86];
  function chartPaths() {
    const W = 600, H = 120, n = CHART.length, max = 92;
    const pts = CHART.map((v, i) => [i * W / (n - 1), H - (v / max) * (H - 12) - 4]);
    let d = `M${pts[0][0]},${pts[0][1].toFixed(1)}`;
    for (let i = 1; i < n; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], cx = (x0 + x1) / 2; d += ` C${cx},${y0.toFixed(1)} ${cx},${y1.toFixed(1)} ${x1},${y1.toFixed(1)}`; }
    return { line: d, area: d + ` L${W},${H} L0,${H} Z` };
  }
  function renderStory() {
    const box = $('#scenes'); box.textContent = '';
    STORY.forEach((s, i) => {
      const sc = h('div', { class: 'scene' + (i === 0 ? ' vis' : ''), 'data-k': s.k, style: i === 0 ? '--v:1' : null });
      if (s.k === 'words') {
        const big = h('h3', { class: 'sc-big' + (s.swoosh && !isAr() ? ' join' : '') }, s.w.map((w, j) => h('span', { class: j === s.acc ? 'a' : null, text: L(w) })));
        sc.append(h('p', { class: 'sc-l', text: L(s.l) }), big);
        if (s.swoosh) sc.append(svgEl('<path d="M6 16 C 120 4, 300 4, 414 14"/>', 'class="swoosh" viewBox="0 0 420 24" aria-hidden="true"'));
        sc.append(h('p', { class: 'sc-p', text: L(s.p) }));
        if (s.icons) sc.append(h('div', { class: 'sc-icons', 'aria-hidden': 'true' }, s.icons.map(n => ico(n, ''))));
        if (s.radial) {
          let ticks = '';
          for (let k = 0; k < 24; k++) { const a = k * 15 * Math.PI / 180, r2 = k % 6 ? 44 : 47; ticks += `<line class="tick" x1="${(50 + Math.cos(a) * 40).toFixed(1)}" y1="${(50 + Math.sin(a) * 40).toFixed(1)}" x2="${(50 + Math.cos(a) * r2).toFixed(1)}" y2="${(50 + Math.sin(a) * r2).toFixed(1)}"/>`; }
          sc.append(h('div', { class: 'radial', 'aria-hidden': 'true' }, svgEl(ticks + '<circle cx="50" cy="50" r="30"/><path d="M38 51l8 8 16-17" stroke-width="3"/>', 'viewBox="0 0 100 100"')));
        }
      } else if (s.k === 'ui') {
        const P = 'pathLength="1"';
        const g = `<rect class="ln" ${P} x="8" y="8" width="304" height="178" rx="12"/><line class="ln" ${P} x1="8" y1="34" x2="312" y2="34"/>`
          + '<circle class="nd" cx="22" cy="21" r="3.5"/><circle class="nd" cx="33" cy="21" r="3.5"/><circle class="nd a" cx="44" cy="21" r="3.5"/>'
          + `<line class="ln" ${P} x1="72" y1="34" x2="72" y2="186"/>` + [52, 68, 84, 100].map(y => `<line class="ln" ${P} x1="20" y1="${y}" x2="${y === 52 ? 60 : 52}" y2="${y}"/>`).join('')
          + [86, 162, 238].map((x, k) => `<rect class="ln${k === 1 ? ' a' : ''}" ${P} x="${x}" y="46" width="64" height="40" rx="7"/>`).join('')
          + `<rect class="ln" ${P} x="86" y="98" width="216" height="76" rx="8"/><polyline class="ln a" ${P} points="96,160 126,146 152,152 182,128 210,134 238,114 266,120 292,106"/>`
          + '<path class="ptr" d="M200 66l16 8-7 2-2 7z"/>';
        sc.append(h('p', { class: 'sc-l', text: L(s.l) }), svgEl(g, 'class="uiw" viewBox="0 0 320 194" aria-hidden="true"'),
          h('h3', { class: 'sc-big' }, h('span', { class: 'a', text: L(s.w[0]) })), h('p', { class: 'sc-p', text: L(s.p) }));
      } else if (s.k === 'kpi') {
        const p = chartPaths();
        const grid = [30, 60, 90].map(y => `<line class="gl" x1="0" y1="${y}" x2="600" y2="${y}"/>`).join('');
        sc.append(h('div', { class: 'kcard' },
          h('div', { class: 'k-head' }, h('b', { text: L(s.t) }), h('span', { class: 'live' }, h('i'), L(s.live))),
          h('div', { class: 'k-row' }, s.kpis.map(k => h('div', { class: 'k' }, h('small', { text: L(k.t) }), h('b', null, h('span', { class: 'kn', 'data-to': k.n, text: '0' }), h('em', { text: k.s }))))),
          svgEl(`<defs><linearGradient id="kfill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2F7BFF" stop-opacity=".35"/><stop offset="1" stop-color="#2F7BFF" stop-opacity="0"/></linearGradient></defs>${grid}<path class="ar" d="${p.area}"/><path class="ln" d="${p.line}"/>`, 'class="k-chart" viewBox="0 0 600 120" preserveAspectRatio="none" aria-hidden="true"'),
          h('p', { class: 'k-foot' }, h('i'), L(s.foot))));
      } else {
        sc.append(h('p', { class: 'sc-l', text: L(s.l) }),
          h('h3', { class: 'sc-fin' }, h('span', { text: L(s.w[0]) }), h('span', { class: 'a', text: L(s.w[1]) })),
          h('p', { class: 'sc-tags', text: s.tags }),
          h('p', { class: 'sc-p' }, L(s.p), h('br'), h('em', { text: L(s.p2) })),
          svgEl('<path d="M4 10h80M74 3l8 7-8 7"/>', 'class="sc-arrow" viewBox="0 0 90 20" aria-hidden="true"'));
      }
      box.append(sc);
    });
  }
  function storyTick() {
    const st = $('#story'); if (!st || st.offsetParent === null) return;
    const r = st.getBoundingClientRect();
    if (r.bottom < -50 || r.top > innerHeight + 50) return;
    const total = r.height - innerHeight;
    const p = clamp(-r.top / total, 0, 1);
    $('#storyBar').style.setProperty('--sp2', p.toFixed(4));
    const sc = $$('.scene', st), N = sc.length, t = p * (N - 1);
    sc.forEach((el, i) => {
      const d = t - i, v = clamp(1 - (Math.abs(d) - 0.12) * 1.9, 0, 1);
      el.style.setProperty('--v', v.toFixed(3));
      el.style.setProperty('--d', clamp(d, -1, 1).toFixed(3));
      el.classList.toggle('vis', v > 0.01);
      if (el.dataset.k === 'kpi') $$('.kn', el).forEach(k => { k.textContent = fmt(Math.round(+k.dataset.to * clamp(v * 1.25, 0, 1))); });
    });
  }

  /* ---------- impact ---------- */
  const ARROW = { up: '<path d="M12 19V6M6 12l6-6 6 6"/>', down: '<path d="M12 5v13M6 12l6 6 6-6"/>' };
  function numTile(t, i) {
    const dec = t.dec || 0;
    const kind = t.ring ? 'rate' : t.sfx === '%' ? (t.dir || 'up') : 'count';
    const arrow = ARROW[kind] ? (() => { const s = h('span', { class: 'nt-arrow', 'aria-hidden': 'true' }); s.innerHTML = '<svg viewBox="0 0 24 24">' + ARROW[kind] + '</svg>'; return s; })() : null;
    const gauge = kind === 'rate'
      ? h('div', { class: 'nt-meter', style: `--p:${t.n}`, 'aria-hidden': 'true' }, h('i'))
      : h('div', { class: 'nt-rule', 'aria-hidden': 'true' }, h('i'));
    return h('article', { class: 'nt', 'data-k': kind, style: `--d:${i * 110}ms` },
      h('div', { class: 'nt-num' }, arrow, h('span', { class: 'count', 'data-to': t.n, 'data-dec': dec, text: fmt(t.n, dec) }), h('small', { text: t.sfx })),
      gauge, h('h4', { text: L(t.t) }), h('p', { text: L(t.d) }));
  }
  function renderImpact() {
    const fl = $('#impFilters'); fl.textContent = '';
    const mk = (id, label, count) => h('button', { class: 'chip', type: 'button', 'aria-pressed': S.impOrg === id, onclick: () => { S.impOrg = id; renderImpact(); } }, label, h('b', { text: count }));
    fl.append(mk('all', T('imp_all'), TILES.length));
    Object.keys(ORG).forEach(k => fl.append(mk(k, L(ORG[k].s), TILES.filter(t => t.org === k).length)));
    const b = $('#bento'); b.textContent = '';
    Object.keys(ORG).filter(k => S.impOrg === 'all' || S.impOrg === k).forEach((k, gi) => {
      const list = TILES.filter(t => t.org === k);
      if (!list.length) return;
      b.append(h('section', { class: 'ngrp rv', style: `--n:${list.length};--d:${gi * 70}ms` },
        h('header', { class: 'ngrp-h' }, h('h3', { text: L(ORG[k].s) }), h('span', { text: T('imp_n', { n: list.length }) })),
        h('div', { class: 'nrow' }, list.map(numTile))));
    });
    watch(b);
  }

  /* ---------- experience ---------- */
  function renderExperience() {
    const tl = $('#tl'); tl.textContent = '';
    EXPERIENCE.forEach(x => {
      const r = ROWS.find(q => q.id === x.row);
      const open = !!S.open[x.row];
      const body = h('div', { class: 'tl-body' + (open ? ' open' : ''), id: 'tlb-' + x.row }, h('div', null, h('ul', null, x.b.map(t => h('li', { text: L(t) })))));
      const btn = h('button', { type: 'button', class: 'tl-more', 'aria-expanded': open, 'aria-controls': 'tlb-' + x.row }, h('span', { text: T(open ? 'exp_less' : 'exp_more') }), ico('chev', ''));
      btn.addEventListener('click', () => {
        S.open[x.row] = !S.open[x.row];
        const o = S.open[x.row];
        body.classList.toggle('open', o); btn.setAttribute('aria-expanded', o);
        btn.firstChild.textContent = T(o ? 'exp_less' : 'exp_more');
      });
      tl.append(h('article', { class: 'tl-item' },
        h('div', { class: 'tl-dot', 'aria-hidden': 'true' }),
        h('div', { class: 'tl-card' },
          h('div', { class: 'tl-top' }, h('h3', { text: L(r.role) }), h('span', { class: 'tl-org', text: L(ORG[r.org].f) })),
          h('div', { class: 'tl-date' }, h('span', { text: `${fmtYM(r.s[0], r.s[1])} – ${r.e ? fmtYM(r.e[0], r.e[1]) : T('present')}` }), h('span', { text: durText(monthsBetween(r)) })),
          btn, body,
          h('div', { class: 'tools' }, x.tools.map(t => h('span', { class: 'tag', text: t }))))));
    });
    watch(tl);
    tlProgress();
  }
  function tlProgress() {
    const tl = $('#tl'); if (!tl) return;
    const r = tl.getBoundingClientRect();
    tl.style.setProperty('--p', clamp((innerHeight * 0.65 - r.top) / r.height, 0, 1).toFixed(3));
  }

  /* ---------- skills: a grid of tiles ---------- */
  const GROUP_COLOR = { bi: '#4D9BFF', ba: '#2DD4BF', sys: '#A78BFA', web: '#F472B6', cloud: '#38BDF8', str: '#FBBF24' };
  const SKILL_ICON = {
    bi: ['chart', 'fx', 'filter', 'db', 'nodes', 'pie', 'gauge', 'sheet', 'doc', 'spark', 'story'],
    ba: ['clip', 'cycle', 'flow', 'flow', 'doc', 'bolt'],
    sys: ['gear', 'link', 'shield', 'archive', 'board', 'loop', 'target'],
    web: ['layout', 'cursor', 'wire', 'proj', 'gear', 'code', 'report', 'shapes', 'film', 'pen', 'palette'], cloud: ['cloud', 'lock'], str: ['bulb', 'target', 'coins', 'decide', 'users']
  };
  function skillById(id) { const [g, i] = id.split(':'); const grp = SKILL_GROUPS.find(x => x.id === g); return { grp, sk: grp.skills[+i] }; }
  function renderSkills() {
    const fl = $('#skFilters'); fl.textContent = '';
    const total = SKILL_GROUPS.reduce((a, g) => a + g.skills.length, 0);
    const mk = (id, label, count, c) => h('button', { class: 'chip', type: 'button', style: c ? `--c:${c}` : null, 'aria-pressed': S.skG === id, onclick: () => { S.skG = id; renderSkills(); } },
      c ? h('i', { class: 'dot' }) : null, label, h('b', { text: count }));
    fl.append(mk('all', T('sk_all'), total));
    SKILL_GROUPS.forEach(g => fl.append(mk(g.id, L(g.t), g.skills.length, GROUP_COLOR[g.id])));
    const wrap = $('#skTiles'); wrap.textContent = '';
    let n = 0;
    SKILL_GROUPS.filter(g => S.skG === 'all' || g.id === S.skG).forEach(g => g.skills.forEach((s, i) => {
      const id = g.id + ':' + i, ev = Math.min(4, s.ev.length);
      wrap.append(h('button', { class: 'sk-tile rv', type: 'button', 'data-sk': id, 'aria-haspopup': 'dialog', style: `--c:${GROUP_COLOR[g.id]};--d:${(n++ % 6) * 55}ms`,
        onclick: () => openSkill(id) },
        ico(SKILL_ICON[g.id][i] || 'spark', 'k-ic'), h('span', { text: L(s.n) }),
        ev ? h('span', { class: 'dots', 'aria-hidden': 'true' }, Array.from({ length: ev }, () => h('i'))) : null));
    }));
    watch(wrap);
  }
  function openSkill(id) {
    const { grp, sk } = skillById(id);
    const body = $('#dlgBody'); body.textContent = '';
    const p = h('div', { class: 'sk-detail' }); body.append(p);
    const own = sk.ev.length > 0, ids = own ? sk.ev : grp.fb;
    p.append(
      h('div', { class: 'sk-detail-head' }, h('div', null, h('h3', { text: L(sk.n) }), h('span', { class: 'tag', text: L(grp.t) })),
        own ? h('span', { class: 'sk-n', text: T('sk_items', { n: sk.ev.length }) }) : null),
      h('p', { class: 'hint', text: own ? T('sk_where') : T('sk_fallback', { g: L(grp.t) }) }),
      h('ul', { class: 'ev' }, ids.map((id, i) => {
        const e = EV[id];
        return h('li', { style: `--d:${i * 70}ms` }, ico(e.k === 'cert' ? 'cert' : e.k === 'proj' ? 'proj' : 'work'),
          h('div', null, h('b', { text: T('ev_' + e.k) + ' · ' + L(e.o) }),
            e.items ? h('span', null, e.items.map(it => h('span', { class: 'ev-line' }, h('bdi', { dir: 'ltr', text: it.t }), h('em', { text: fmtYM(it.y, it.m) })))) : h('span', { text: L(e.t) }),
            e.go ? h('a', { class: 'linkbtn', href: e.go, 'data-close': '', text: T('sk_see_work') }) : null));
      })));
    dlg.setAttribute('aria-label', L(sk.n));
    showDlg(dlg, 'mid');
  }

  /* ---------- portfolio ---------- */
  function renderWork() {
    const fl = $('#wFilters'); fl.textContent = '';
    const mk = (id, label, count) => h('button', { class: 'chip', type: 'button', 'aria-pressed': S.wTheme === id, onclick: () => { S.wTheme = id; renderWork(); } }, label, h('b', { text: count }));
    fl.append(mk('all', T('work_all'), WORK.length));
    THEMES.forEach(t => { const c = WORK.filter(w => w.th === t.id).length; if (c) fl.append(mk(t.id, L(t.t), c)); });
    const g = $('#wGrid'); g.textContent = '';
    const list = WORK.filter(w => S.wTheme === 'all' || w.th === S.wTheme);
    $('#wCount').textContent = T('work_count', { n: list.length, t: WORK.length });
    if (!list.length) { g.append(h('p', { class: 'empty', text: T('work_none') })); return; }
    list.forEach((w, i) => {
      const th = THEMES.find(t => t.id === w.th);
      const card = h('article', { class: 'wcard rv', id: 'work-' + w.id, style: `--d:${(i % 3) * 80}ms` },
        h('div', { class: 'wmedia' }, h('img', { src: 'assets/t' + pad(w.n) + '.jpg', alt: '', width: 1100, height: 619, loading: 'lazy', decoding: 'async', draggable: 'false' })),
        h('div', { class: 'wbody' },
          h('h3', { text: L(w.t) }),
          h('p', { text: L(w.d) }),
          h('ul', { class: 'feats' }, w.ft.map(f => h('li', { text: L(f) }))),
          h('div', { class: 'wfoot' },
            h('span', { class: 'tag alt', text: L(th.t) }),
            h('button', { class: 'read', type: 'button', 'aria-label': T('work_read') + ': ' + L(w.t), onclick: e => { e.stopPropagation(); openWork(w); } }, T('work_read'), ico('arrow', '')))));
      card.addEventListener('click', () => openWork(w));
      g.append(card);
    });
    watch(g);
  }

  /* ---------- dialogs ---------- */
  const dlg = $('#dlg'), composer = $('#composer');
  let cursorOn = false;
  function showDlg(d, cls) {
    d.classList.toggle('small', cls === 'small');
    d.classList.toggle('mid', cls === 'mid');
    root.classList.remove('cur-on');
    if (!d.open) d.showModal();
  }
  [dlg, composer].forEach(d => {
    d.addEventListener('close', () => { if (cursorOn && !$('dialog[open]')) root.classList.add('cur-on'); });
    d.addEventListener('click', e => {
      const go = e.target.closest('a[href^="#"][data-close]');
      if (go) { e.preventDefault(); d.close(); const t = $(go.getAttribute('href')); if (t) setTimeout(() => t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }), 30); return; }
      if (e.target === d || e.target.closest('[data-close]')) d.close();
    });
  });
  function openWork(w) {
    const th = THEMES.find(t => t.id === w.th), body = $('#dlgBody');
    body.textContent = '';
    body.append(h('div', { class: 'wd' },
      h('div', { class: 'wd-img' }, h('img', { src: 'assets/d' + pad(w.n) + '.jpg', alt: L(w.t), width: DIM[w.n][0], height: DIM[w.n][1], decoding: 'async' })),
      h('div', { class: 'wd-tx' },
        h('span', { class: 'tag', text: L(th.t) }),
        h('h2', { text: L(w.t) }),
        h('p', { text: L(w.d) }),
        h('ul', { class: 'feats' }, w.ft.map(f => h('li', { text: L(f) }))),
        h('p', { class: 'wd-note', text: T('work_priv') }),
        h('div', { class: 'wd-acts' },
          h('button', { class: 'btn btn-primary', type: 'button', text: T('work_similar'), onclick: () => { dlg.close(); openComposer('project', T('similar_msg', { t: L(w.t) })); } }),
          h('button', { class: 'btn btn-ghost', type: 'button', 'data-close': '', text: T('close') })))));
    dlg.setAttribute('aria-label', L(w.t));
    showDlg(dlg);
  }

  /* ---------- credentials ---------- */
  const catOf = id => CERT_CATS.find(c => c.id === id);
  function renderCreds() {
    const edu = $('#edu'); edu.textContent = '';
    const m = ROWS.find(r => r.id === 'msc'), b = ROWS.find(r => r.id === 'bsc');
    const card = (title, org, r, i) => h('article', { class: 'edu-card rv', style: `--d:${i * 90}ms` }, ico('cap', 'e-ic'), h('h3', { text: title }), h('span', { class: 'org', text: org }),
      h('span', { class: 'date', text: `${fmtYM(r.s[0], r.s[1])} – ${fmtYM(r.e[0], r.e[1])}` }));
    edu.append(card(T('edu_msc'), T('edu_msc_o'), m, 0), card(T('edu_bsc'), T('edu_bsc_o'), b, 1),
      h('article', { class: 'edu-card rv', style: '--d:180ms' }, h('span', { class: 'big' }, h('span', { class: 'count', 'data-to': CERTS.length, text: CERTS.length })), h('h3', { text: T('edu_certs') }), h('span', { class: 'org', text: T('edu_certs_o') })));
    const fl = $('#cFilters'); fl.textContent = '';
    const mk = (id, label, count, c) => h('button', { class: 'chip', type: 'button', style: c ? `--c:${c}` : null, 'aria-pressed': S.cCat === id, onclick: () => { S.cCat = id; renderCreds(); } },
      c ? h('i', { class: 'dot' }) : null, label, h('b', { text: count }));
    fl.append(mk('all', T('cert_all'), CERTS.length));
    CERT_CATS.forEach(c => fl.append(mk(c.id, L(c.t), CERTS.filter(x => x.c === c.id).length, c.c)));
    const box = $('#certs'); box.textContent = '';
    const all = [...CERTS].reverse();
    all.filter(c => S.cCat === 'all' || c.c === S.cCat).forEach((c, i) => {
      const cat = catOf(c.c);
      const el = h('button', { class: 'cert rv', type: 'button', style: `--c:${cat.c};--d:${(i % 4) * 70}ms`, 'aria-label': `${c.t}, ${fmtYM(c.y, c.m)}. ${T('cert_open')}` },
        h('span', { class: 'c-top' }, ico('medal', 'medal'), h('time', { text: fmtYM(c.y, c.m) })),
        h('b', { dir: 'ltr', text: c.t }),
        h('span', { class: 'cat', text: L(cat.t) }));
      el.addEventListener('click', () => openCert(c, all.indexOf(c) + 1, all.length));
      tilt(el, 7);
      box.append(el);
    });
    $('#langLine').textContent = T('lang_ar') + '  ·  ' + T('lang_en');
    watch(edu); watch(box);
  }
  function openCert(c, i, n) {
    const cat = catOf(c.c), body = $('#dlgBody');
    body.textContent = '';
    body.append(h('div', { class: 'cd', style: `--c:${cat.c}` },
      ico('medal', 'medal'),
      h('p', { class: 'eyebrow', text: T('cert_of', { i, n }) }),
      h('h2', { dir: 'ltr', text: c.t }),
      h('dl', null, h('div', null, h('dt', { text: T('cert_field') }), h('dd', { text: L(cat.t) })), h('div', null, h('dt', { text: T('cert_issued') }), h('dd', { text: fmtYM(c.y, c.m) }))),
      h('button', { class: 'btn btn-ghost btn-sm', type: 'button', 'data-close': '', text: T('close') })));
    dlg.setAttribute('aria-label', c.t);
    showDlg(dlg, 'small');
  }

  /* ---------- services + process ---------- */
  const SRV_COLOR = [['#1F5FE0', '#6FA8FF'], ['#C0367A', '#F58FC0'], ['#0B7FB0', '#4FD1F5'], ['#B4630E', '#F5B45B'], ['#5B3FD6', '#A792FF'], ['#0A6FB8', '#5BB8F5'], ['#4338CA', '#8F8CFF'], ['#0E7C70', '#4FD8C4'], ['#9A2FB8', '#D08CF5']];
  function renderServices() {
    const s = $('#srv'); s.textContent = '';
    SERVICES_V.forEach((x, i) => {
      const [c, l] = SRV_COLOR[x.i % SRV_COLOR.length];
      const card = h('article', { class: 'srv-card rv', style: `--c:${c};--l:${l};--d:${(i % 3) * 90}ms` },
        ico(x.ic, 's-ic'), h('h3', { text: L(x.t) }), h('p', { text: L(x.d) }),
        h('button', { class: 's-go', type: 'button', onclick: e => { e.stopPropagation(); requestService(x); } }, T('srv_request'), ico('arrow', '')));
      card.addEventListener('pointerenter', e => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--cx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
        card.style.setProperty('--cy', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
      });
      card.addEventListener('click', () => requestService(x));
      s.append(card);
    });
    watch(s);
    const ph = $('#procH'); ph.textContent = '';
    ph.append(h('span', { text: L(PROCESS.h[0]) }), ico('arrow', 'arr'), h('span', { class: 'a', text: L(PROCESS.h[1]) }));
    const pp = $('#procP'); pp.textContent = '';
    pp.append(L(PROCESS.p) + ' ', h('b', { text: L(PROCESS.pb) }));
    const st = $('#steps'); st.textContent = '';
    STEPS.forEach((x, i) => st.append(h('li', { style: `--i:${i}` }, ico(PROCESS.icons[i], 'ps-ic'), h('b', null, h('i', { class: 'ps-n', text: i + 1 }), L(x.t)), h('span', { text: L(x.d) }))));
    const proc = $('#proc'); proc.classList.add('rv');
    watch(proc.parentNode);
  }
  function requestService(x) { openComposer('project', L(x.msg)); }

  /* ---------- contact ---------- */
  let toastT;
  function toast(msg) {
    const t = $('#toast'), host = $('dialog[open]') || document.body;
    if (t.parentNode !== host) host.append(t);
    t.textContent = msg; t.classList.add('on');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2200);
  }
  async function copyText(txt) {
    try { await navigator.clipboard.writeText(txt); toast(T('copied')); }
    catch (e) {
      try {
        const ta = h('textarea', { style: 'position:fixed;opacity:0' }); ta.value = txt; ($('dialog[open]') || document.body).append(ta); ta.select();
        const ok = document.execCommand('copy'); ta.remove();
        toast(T(ok ? 'copied' : 'copy_fail'));
      } catch (e2) { toast(T('copy_fail')); }
    }
  }
  function renderContact() {
    const c = $('#chans'); c.textContent = '';
    const body = (ic, title, sub, val) => [ico(ic, 'chan-ic'), h('b', { text: title }), h('small', { text: sub }), h('span', { class: 'val', text: val })];
    const link = (href, ext, kids) => h('a', { class: 'chan-link', href, target: ext ? '_blank' : null, rel: ext ? 'noopener' : null }, kids);
    const copyBtn = (v, label) => h('button', { class: 'chan-copy', type: 'button', 'aria-label': T('copy') + ': ' + label, onclick: () => copyText(v) }, ico('copy', ''), T('copy'));
    c.append(
      h('div', { class: 'chan rv' }, link('https://wa.me/' + ME.wa, true, body('wa', T('ct_wa'), T('ct_wa_note'), ME.phone))),
      h('div', { class: 'chan rv', style: '--d:80ms' }, link('mailto:' + ME.email, false, body('mail', T('ct_email'), T('ct_email_sub'), ME.email)), copyBtn(ME.email, ME.email)),
      h('div', { class: 'chan rv', style: '--d:160ms' }, link(ME.li, true, body('li', T('ct_li'), T('ct_li_sub'), ME.liText))),
      h('div', { class: 'chan rv', style: '--d:240ms' }, h('button', { class: 'chan-link', type: 'button', onclick: () => copyText(ME.phone) }, body('phone', T('ct_phone'), T('ct_phone_sub'), ME.phone))));
    watch(c);
    renderForm();
  }
  function composeMsg() {
    const out = [T('m_hello')];
    if (S.fMsg.trim()) out.push('', S.fMsg.trim());
    const who = [];
    if (S.fName.trim()) who.push(T('m_name') + ': ' + S.fName.trim());
    if (S.fContact.trim()) who.push(T('m_contact') + ': ' + S.fContact.trim());
    if (who.length) out.push('', ...who);
    return out.join('\n');
  }
  function renderForm() {
    const txt = composeMsg();
    $('#fWa').href = `https://wa.me/${ME.wa}?text=${encodeURIComponent(txt)}`;
    $('#fMail').href = `mailto:${ME.email}?subject=${encodeURIComponent(T('mail_subject'))}&body=${encodeURIComponent(txt)}`;
    $('#fCall').href = 'tel:' + ME.phone.replace(/[^+\d]/g, '');
  }
  function openComposer(aud, msg) {
    if (aud) S.cAud = aud;
    if (msg != null) { S.fMsg = msg; $('#fMsg').value = msg; }
    renderForm();
    showDlg(composer);
    setTimeout(() => $('#fMsg').focus({ preventScroll: true }), reduce ? 0 : 120);
  }

  /* ---------- section dividers ---------- */
  function renderDividers() {
    let n = 0;
    $$('#main > .sec').forEach(sec => {
      let d = $(':scope > .sdiv', sec);
      if (!d) {
        d = h('div', { class: 'sdiv', 'aria-hidden': 'true' }, h('i', { class: 'sd-l' }), h('span', { class: 'sd-n' }, h('b')), h('i', { class: 'sd-l' }));
        d.addEventListener('pointermove', e => { const r = d.getBoundingClientRect(); d.style.setProperty('--mx', (e.clientX - r.left) + 'px'); });
        sec.prepend(d);
      }
      if (!sec.hidden) $('b', d).textContent = pad(++n);
    });
  }
  function dividerTick(vh) {
    $$('#main > .sec').forEach(sec => {
      if (sec.hidden) return;
      const r = sec.getBoundingClientRect();
      if (r.bottom < -vh || r.top > vh * 2) return;
      const d = $(':scope > .sdiv', sec);
      if (d) d.style.setProperty('--p', clamp((vh * 0.6 - r.top) / r.height, 0, 1).toFixed(3));
    });
  }

  /* ---------- footer ---------- */
  function renderFooter() {
    const s = $('#ftSoc'); s.textContent = ''; s.append(...socialLinks('soc'));
  }

  /* ---------- resume download ---------- */
  function downloadCV(e) {
    const a = e.target.closest && e.target.closest('[data-cv]');
    if (!a || !CAP.dl) return;
    e.preventDefault();
    fetch(ME.cv).then(r => { if (!r.ok) throw new Error('http'); return r.blob(); })
      .then(b => CAP.dl.save({ filename: 'Anas_Mahrous_CV.pdf', data: b }))
      .then(() => toast(T('cv_saved')))
      .catch(err => {
        if (err && err.code === 'declined') return;
        toast(T('cv_fail'));
        const l = h('a', { href: ME.cv, target: '_blank', rel: 'noopener' }); document.body.append(l); l.click(); l.remove();
      });
  }

  /* ---------- pointer: custom cursor, glow that follows, tilt ---------- */
  function tilt(el, max) {
    if (reduce || !finePointer) return;
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--ry', (((e.clientX - r.left) / r.width - 0.5) * max).toFixed(2) + 'deg');
      el.style.setProperty('--rx', ((0.5 - (e.clientY - r.top) / r.height) * max).toFixed(2) + 'deg');
    });
    el.addEventListener('pointerleave', () => { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); });
  }
  function initPointer() {
    if (reduce) return;
    const orb = $('.orb.follow'), dot = $('.cur-dot'), ring = $('.cur-ring'), cur = $('.cur');
    let x = innerWidth / 2, y = innerHeight * 0.4, rx = x, ry = y, ox = x, oy = y, raf = 0;
    if (finePointer) { cursorOn = true; root.classList.add('cur-on'); }
    const place = () => {
      ring.style.transform = `translate(${rx.toFixed(1)}px,${ry.toFixed(1)}px)`;
      orb.style.transform = `translate(${(ox - 280).toFixed(1)}px,${(oy - 280).toFixed(1)}px)`;
    };
    const tick = () => {
      rx += (x - rx) * 0.2; ry += (y - ry) * 0.2; ox += (x - ox) * 0.06; oy += (y - oy) * 0.06;
      place();
      raf = Math.abs(x - ox) + Math.abs(y - oy) > 0.5 ? requestAnimationFrame(tick) : 0;
    };
    place();
    addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      x = e.clientX; y = e.clientY;
      dot.style.transform = `translate(${x}px,${y}px)`;
      cur.classList.remove('out');
      const t = e.target.closest && e.target.closest('a,button,input,textarea,.wcard,.srv-card,.sk-tile,.cert,.chan,[role=button]');
      cur.classList.toggle('hov', !!t);
      if (!raf) raf = requestAnimationFrame(tick);
    }, { passive: true });
    document.addEventListener('pointerleave', () => cur.classList.add('out'));
    addEventListener('pointerdown', () => cur.classList.add('down'));
    addEventListener('pointerup', () => cur.classList.remove('down'));
    const pill = $('.nav-pill');
    pill.addEventListener('pointermove', e => { const r = pill.getBoundingClientRect(); pill.style.setProperty('--nx', (e.clientX - r.left) + 'px'); });
  }


  /* ---------- hanging ID badge: verlet lanyard + card on a rigid arm ---------- */
  const Badge = (() => {
    const hero = $('#top'), stage = $('#heroPhoto'), cv = $('#strap'), el = $('#badge'), card = $('#bCard');
    const ctx = cv.getContext('2d');
    const N = 14, G = 0.3, DAMP = 0.992, IT = 12, STEP = 1000 / 120;
    const LABEL = 'ANAS MAHROUS  •  DATA ANALYST  •  UI/UX DESIGNER  •  ';
    let W = 0, H = 0, dpr = 1, ax = 0, ay = -40, L = 12, arm = 200, sw = 14;
    let pts = [], B = null, drag = null, flip = 0, flipT = 0, tw = 0, running = false, visible = true, started = false, last = 0, acc = 0, raf = 0;
    const active = () => stage.offsetParent !== null;
    function measure() {
      if (!active()) return false;
      const hr = hero.getBoundingClientRect(), sr = stage.getBoundingClientRect();
      W = hero.clientWidth; H = hero.clientHeight; dpr = Math.min(2, devicePixelRatio || 1);
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); cv.style.width = W + 'px'; cv.style.height = H + 'px';
      ax = sr.left - hr.left + sr.width / 2; ay = -40;
      const bw = el.offsetWidth; sw = bw < 220 ? 15 : 18;
      arm = 24 + bw * 0.7;
      L = Math.max(6, (sr.top - hr.top + 8 - ay) / N);
      return true;
    }
    function place(intro) {
      const side = isAr() ? -1 : 1;
      pts = [];
      for (let i = 0; i <= N; i++) {
        const x = intro ? ax + side * i * L * 0.85 : ax, y = intro ? ay - i * L * 0.35 : ay + i * L;
        pts.push({ x, y, px: x, py: y });
      }
      const c = pts[N];
      B = intro ? { x: c.x + side * arm * 0.9, y: c.y - arm * 0.3 } : { x: c.x, y: c.y + arm };
      B.px = B.x; B.py = B.y;
    }
    function solve(a, b, len, wa, wb, slack) {
      const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1e-4;
      if (slack && d <= len) return;
      const s = wa + wb; if (!s) return;
      const k = (d - len) / d / s;
      a.x += dx * k * wa; a.y += dy * k * wa; b.x -= dx * k * wb; b.y -= dy * k * wb;
    }
    function step() {
      for (let i = 1; i <= N; i++) {
        const p = pts[i], vx = (p.x - p.px) * DAMP, vy = (p.y - p.py) * DAMP;
        p.px = p.x; p.py = p.y; p.x += vx; p.y += vy + G;
      }
      let vx = (B.x - B.px) * DAMP, vy = (B.y - B.py) * DAMP;
      const sp = Math.hypot(vx, vy); if (sp > 40) { vx *= 40 / sp; vy *= 40 / sp; }
      B.px = B.x; B.py = B.y; B.x += vx; B.y += vy + G;
      if (drag) { B.x += (drag.tx - B.x) * 0.3; B.y += (drag.ty - B.y) * 0.3; }
      pts[0].x = ax; pts[0].y = ay;
      for (let k = 0; k < IT; k++) {
        for (let i = 0; i < N; i++) solve(pts[i], pts[i + 1], L, i === 0 ? 0 : 1, 1, true);
        solve(pts[N], B, arm, 1, 0.3, false);
      }
    }
    function strapPath() {
      ctx.beginPath(); ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < N; i++) { const mx = (pts[i].x + pts[i + 1].x) / 2, my = (pts[i].y + pts[i + 1].y) / 2; ctx.quadraticCurveTo(pts[i].x, pts[i].y, mx, my); }
      ctx.lineTo(pts[N].x, pts[N].y);
    }
    function draw(now) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      strapPath(); ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = sw + 5; ctx.stroke();
      strapPath(); ctx.strokeStyle = '#2A5BC4'; ctx.lineWidth = sw; ctx.stroke();
      strapPath(); ctx.strokeStyle = '#0E2253'; ctx.lineWidth = sw - 3; ctx.stroke();
      /* name printed along the strap */
      const seg = []; let total = 0;
      for (let i = 0; i < N; i++) { const a = pts[i], b = pts[i + 1], l = Math.hypot(b.x - a.x, b.y - a.y); seg.push([a, b, l, total]); total += l; }
      ctx.fillStyle = '#fff'; ctx.font = `700 ${sw * 0.5}px Alexandria, sans-serif`; ctx.textBaseline = 'middle';
      let s = 30, j = 0, si = 0;
      while (s < total - 8) {
        const ch = LABEL[j % LABEL.length], w = ctx.measureText(ch).width + 1.2;
        while (si < seg.length - 1 && seg[si][3] + seg[si][2] < s) si++;
        const [a, b, l, off] = seg[si], t = l ? (s - off) / l : 0;
        ctx.save(); ctx.translate(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t); ctx.rotate(Math.atan2(b.y - a.y, b.x - a.x)); ctx.fillText(ch, 0, 0); ctx.restore();
        s += w; j++;
      }
      const c = pts[N], ang = Math.atan2(B.x - c.x, B.y - c.y);
      el.style.transform = `translate(${c.x.toFixed(1)}px,${c.y.toFixed(1)}px) rotate(${(-ang).toFixed(4)}rad)`;
      const vx = B.x - B.px;
      tw += (clamp(vx * 4, -55, 55) - tw) * 0.08;
      flip += (flipT - flip) * (reduce ? 1 : 0.1);
      const idle = reduce ? 0 : Math.sin(now / 1500) * 11;
      const ry = flip * 180 + tw + idle;
      card.style.setProperty('--ry', ry.toFixed(2) + 'deg');
      el.style.setProperty('--tw', ((ry % 360) / 6).toFixed(2));
    }
    function frame(now) {
      raf = 0;
      if (!running) return;
      acc += Math.min(64, now - last); last = now;
      let n = 0; while (acc >= STEP && n < 8) { step(); acc -= STEP; n++; }
      draw(now);
      raf = requestAnimationFrame(frame);
    }
    function sync() {
      const go = started && visible && !reduce && !document.hidden && active();
      if (go && !running) { running = true; last = performance.now(); acc = 0; if (!raf) raf = requestAnimationFrame(frame); }
      if (!go) running = false;
    }
    function toggleFlip() { flipT = flipT ? 0 : 1; if (reduce || !running) draw(performance.now()); }
    function hxy(e) { const r = hero.getBoundingClientRect(); return [clamp(e.clientX - r.left, 8, W - 8), clamp(e.clientY - r.top, -60, H - 8)]; }
    el.addEventListener('pointerdown', e => {
      if (reduce || !B) return;
      try { el.setPointerCapture(e.pointerId); } catch (err) { /* synthetic or finished pointer */ }
      const [x, y] = hxy(e);
      drag = { id: e.pointerId, sx: e.clientX, sy: e.clientY, t: performance.now(), moved: 0, ox: B.x - x, oy: B.y - y, tx: B.x, ty: B.y };
      el.classList.add('drag');
    });
    el.addEventListener('pointermove', e => {
      if (!drag || e.pointerId !== drag.id) return;
      const [x, y] = hxy(e);
      drag.tx = x + drag.ox; drag.ty = y + drag.oy;
      drag.moved = Math.max(drag.moved, Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy));
    });
    const end = () => {
      if (!drag) return;
      const tap = drag.moved < 6 && performance.now() - drag.t < 450;
      drag = null; el.classList.remove('drag');
      if (tap) toggleFlip();
    };
    el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
    el.addEventListener('click', e => { if (reduce) toggleFlip(); });
    el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleFlip(); } });
    new IntersectionObserver(es => { visible = es[0].isIntersecting; sync(); }).observe(hero);
    document.addEventListener('visibilitychange', sync);
    let rt;
    addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => relayout(false), 150); });
    function relayout(hard) {
      if (!measure()) { running = false; return; }
      if (hard || !B || reduce) place(false);
      draw(performance.now()); sync();
    }
    return {
      init() { if (measure()) { place(!reduce); draw(performance.now()); } },
      start() { started = true; if (!B) relayout(true); sync(); },
      relayout
    };
  })();

  /* ---------- scroll: rail, text reveals, story, timeline ---------- */
  function scrollTick() {
    const vh = innerHeight, max = root.scrollHeight - vh;
    root.style.setProperty('--sp', (max > 0 ? clamp(scrollY / max, 0, 1) : 0).toFixed(4));
    if (!reduce) {
      $$('.split').forEach(el => { const r = el.getBoundingClientRect(); if (r.top < vh * 1.2 && r.bottom > -vh * 0.2) el.style.setProperty('--t', clamp((vh * 0.96 - r.top) / (vh * 0.42), 0, 1).toFixed(3)); });
      $$('.sweep').forEach(el => { const r = el.getBoundingClientRect(); if (r.top < vh * 1.2 && r.bottom > -vh * 0.2) el.style.setProperty('--t', clamp((vh * 0.86 - r.top) / (r.height + vh * 0.3), 0, 1).toFixed(3)); });
      const fb = $('#ftBig'), r = fb.getBoundingClientRect();
      if (r.top < vh * 1.2) fb.style.setProperty('--t', clamp((vh * 0.98 - r.top) / (vh * 0.55), 0, 1).toFixed(3));
      storyTick();
    }
    tlProgress();
    dividerTick(vh);
  }
  let ticking = false;
  const onScroll = () => { if (ticking) return; ticking = true; requestAnimationFrame(() => { ticking = false; scrollTick(); }); };

  /* ---------- navigation ---------- */
  function openMenu(on) {
    const mm = $('#mmenu'), burger = $('#burger');
    burger.setAttribute('aria-expanded', on);
    if (on) {
      const box = $('#mmLinks'); box.textContent = '';
      $$('#menu a').forEach((a, i) => { if (!a.hidden) box.append(h('a', { href: a.getAttribute('href'), class: a.classList.contains('on') ? 'on' : null, style: `--i:${i}`, text: a.textContent })); });
      mm.hidden = false; root.classList.add('loading');
      $('#mmClose').focus();
    } else { mm.hidden = true; root.classList.remove('loading'); burger.focus({ preventScroll: true }); }
  }
  function initNav() {
    $('#burger').addEventListener('click', () => openMenu(true));
    $('#mmClose').addEventListener('click', () => openMenu(false));
    $('#mmLinks').addEventListener('click', e => { if (e.target.closest('a')) { $('#mmenu').hidden = true; root.classList.remove('loading'); $('#burger').setAttribute('aria-expanded', 'false'); } });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#mmenu').hidden) openMenu(false); });
    const links = $$('#menu a');
    const spy = new IntersectionObserver(es => {
      es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.dataset.nav === e.target.id)); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    SECTIONS.forEach(id => spy.observe($('#' + id)));
    document.addEventListener('click', downloadCV);
    document.addEventListener('click', e => { const a = e.target.closest('[data-go]'); if (a) { S.cAud = a.dataset.go; renderForm(); } });
    $('#langBtn').addEventListener('click', () => { S.lang = isAr() ? 'en' : 'ar'; store.set('am-lang2', S.lang); renderAll(); });
    $('#ctStart').addEventListener('click', () => openComposer());
    $('#fName').addEventListener('input', e => { S.fName = e.target.value; renderForm(); });
    $('#fContact').addEventListener('input', e => { S.fContact = e.target.value; renderForm(); });
    $('#fMsg').addEventListener('input', e => { S.fMsg = e.target.value; renderForm(); });
    $('#ctForm').addEventListener('submit', e => e.preventDefault());
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll, { passive: true });
  }

  /* ---------- opening screen ---------- */
  function initLoader() {
    const ld = $('#loader');
    const done = () => {
      if (root.classList.contains('ready')) return;
      ld.classList.add('out'); root.classList.add('ready'); root.classList.remove('loading');
      setTimeout(() => Badge.start(), 250);
      setTimeout(() => { ld.hidden = true; }, 1000);
    };
    if (reduce) { ld.hidden = true; root.classList.add('ready'); Badge.start(); return; }
    root.classList.add('loading');
    const t0 = performance.now();
    const fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    fontsReady.then(() => setTimeout(done, Math.max(0, 2200 - (performance.now() - t0))));
    setTimeout(done, 4200);
    ld.addEventListener('click', done);
  }

  /* ---------- boot ---------- */
  function renderAll() {
    applyStatic(); renderHero(); renderAbout(); renderStory(); renderWork(); renderImpact();
    renderServices(); renderSkills(); renderExperience(); renderCreds(); renderContact(); renderFooter(); renderDividers();
    startTyped(); watch(); scrollTick();
    if (badgeReady) Badge.relayout(false);
  }
  let badgeReady = false;
  const sections = () => SECTIONS.map(id => ({ id, label: UI0['nav_' + id] }));
  const ready = (async () => {
    CAP.dl = await cap('downloads');
    const user = await cap('user');
    try { CAP.owner = !!(user && await user.isOwner()); } catch (e) { CAP.owner = false; }
    await loadCfg();
    applyCfg(); renderAll();
    return { owner: CAP.owner, db: !!CAP.db };
  })();
  window.SITE = {
    ready, UI0, ME0, WORK0, SERVICES, SECTIONS, EDITABLE, THEMES,
    cfg: () => CFG, set: c => { CFG = Object.assign(blankCfg(), c); },
    apply: () => { applyCfg(); renderAll(); }, save: saveCfg, blank: blankCfg,
    T, L, toast, copy: copyText, isAr, lang: () => S.lang, sections
  };
  applyCfg(); renderAll();
  Badge.init(); badgeReady = true;
  initLoader(); initNav(); initPointer();
})();
