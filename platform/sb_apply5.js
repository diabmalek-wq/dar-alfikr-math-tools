/* v29: Arabic account chip + cards cloud sync, integrity count kept on resume, 48 new Qudurat memory cards,
   public figure file for the printable bank. Run after SB.crawl(). */
window.SB_APPLY5 = async (delta) => {
  const log = [], miss = [], bad = [];
  const extra = ['/me/', '/a/', '/teacher/tools/', '/qudurat/gen/', '/sat/gen/', '/exams/', '/exams/sat/', '/exams/saat/', '/exams/gat/', '/exams/qudurat/', '/exams/ap/', '/sitemap.xml', '/robots.txt', '/assets/sawab-gen.js', '/assets/sawab-gen.css', '/assets/sawab-plus.js', '/assets/sawab-plus.css', '/assets/sawab-resume.js'];
  for (const p of extra) { const r = await fetch(p, { redirect: 'manual', cache: 'no-store' }); if (r.status !== 200) { miss.push(p + ':' + (r.status || r.type)); continue } SB.files.set(p.endsWith('/') ? p + 'index.html' : p, new Uint8Array(await r.arrayBuffer())) }
  const ed = (p, a, b, why) => { const s = SB.getT(p); if (s.includes(b)) { log.push(p + ' already ' + why); return } const n = s.split(a).length - 1; if (n !== 1) throw new Error(p + ': anchor x' + n + ' (' + why + ')'); SB.setT(p, s.replace(a, () => b)); log.push(p + ' · ' + why) };
  const AC = '/assets/sawab-account.js';
  const TR = `const AR_ = () => document.documentElement.lang === 'ar' || document.documentElement.dir === 'rtl';
  const TR_ = { 'Sign in': 'تسجيل الدخول', 'Sign out': 'تسجيل الخروج', 'Saved': 'محفوظ', 'Offline · will retry': 'غير متصل · سنعيد المحاولة', 'Sign in to Sawab': 'سجّل الدخول إلى صواب',
    'POPBODY': 'استخدم حساب Google المدرسي. تُفتح أقسامك بعد أن يضيفك معلمك إلى مجموعة فصلك، ويرافقك تقدّمك على أي جهاز.', 'Loading…': 'جارٍ التحميل…',
    'Only your name, email and practice results are stored.': 'لا يُحفظ إلا اسمك وبريدك ونتائج تدريبك.', 'Teacher dashboard': 'لوحة المعلم',
    'Google sign-in could not load. Check your connection.': 'تعذّر تحميل تسجيل الدخول بـ Google. تحقّق من الاتصال.', 'Sign-in failed: ': 'تعذّر تسجيل الدخول: ' };
  const t_ = s => (AR_() && TR_[s]) || (s === 'POPBODY' ? 'Use your school Google account. Your sections open once your teacher has added you to your class group, and your progress follows you to any device.' : s);
  let AUTH = LSg('sawab_auth', null);`;
  ed(AC, '`<button class="sa-in">Sign in</button>`', "`<button class=\"sa-in\">${t_('Sign in')}</button>`", 'chip');
  ed(AC, 'function setSync(t) { syncTxt = t;', 'function setSync(t) { syncTxt = t = t_(t);', 'sync text');
  ed(AC, '<b>Sign in to Sawab</b><p>Use your school Google account. Your sections open once your teacher has added you to your class group, and your progress follows you to any device.</p><div id="sp-g">Loading…</div><small>Only your name, email and practice results are stored.</small>',
    "<b>${t_('Sign in to Sawab')}</b><p>${t_('POPBODY')}</p><div id=\"sp-g\">${t_('Loading…')}</div><small>${t_('Only your name, email and practice results are stored.')}</small>", 'popup');
  ed(AC, `'<a href="/teacher/">Teacher dashboard</a>'`, `'<a href="/teacher/">' + t_('Teacher dashboard') + '</a>'`, 'menu');
  ed(AC, '<button class="sa-out">Sign out</button>', "<button class=\"sa-out\">${t_('Sign out')}</button>", 'sign out');
  { const s = SB.getT(AC); if (!s.includes("t_('Google sign-in could not load")) { SB.setT(AC, s.split("'Google sign-in could not load. Check your connection.'").join("t_('Google sign-in could not load. Check your connection.')")); log.push('gis error x' + (s.split("'Google sign-in could not load").length - 1)) } }
  { const s = SB.getT(AC); if (!s.includes("t_('Sign-in failed: ')")) SB.setT(AC, s.split("'Sign-in failed: '").join("t_('Sign-in failed: ')")) }
  ed(AC, "let AUTH = LSg('sawab_auth', null);", TR, 'arabic strings');
  ed(AC, "'<b>Sign in to open ' + SECNAME[need] + '.</b> Use your school Google account.'", "(AR_() ? '<b>سجّل الدخول لفتح ' + SECNAME[need] + '.</b> استخدم حساب Google المدرسي.' : '<b>Sign in to open ' + SECNAME[need] + '.</b> Use your school Google account.')", 'need banner');
  ed(AC, "nb: 'sawab_nb_' + ex, en: 'sawab_en' })", "nb: 'sawab_nb_' + ex, en: 'sawab_en', cards: 'sawab_cards_' + ex, cardsq: 'sawab_cards_qudurat' })", 'cards keys');
  ed(AC, "en: LSg(k.en, null) || undefined } };", "en: LSg(k.en, null) || undefined, cards: LSg(k.cards, null) || undefined, cardsq: ex === 'gat' ? (LSg(k.cardsq, null) || undefined) : undefined } };", 'cards snap');
  ed(AC, "if (st.nb) LSs(k.nb, st.nb);", "if (st.nb) LSs(k.nb, st.nb); const nk_ = o => o ? JSON.stringify(o).length : 0; if (st.cards && nk_(st.cards) >= nk_(LSg(k.cards, null))) LSs(k.cards, st.cards); if (st.cardsq && nk_(st.cardsq) >= nk_(LSg(k.cardsq, null))) LSs(k.cardsq, st.cardsq);", 'cards write');
  ed(AC, "sawab-plus.js?v=28", "sawab-plus.js?v=29", 'plus v29'); ed(AC, "sawab-plus.css?v=28", "sawab-plus.css?v=29", 'plus css v29');
  for (const e of ['gat', 'saat', 'ap']) {
    const p = '/' + e + '/mock/index.html', s = SB.getT(p);
    if (s.includes('window.__PXI=')) { log.push(p + ' already integrity'); continue }
    const m = s.match(/const L=\{was:false,on:false[^;]*\};/g); if (!m || m.length !== 1) throw new Error(p + ': integrity L x' + (m ? m.length : 0));
    SB.setT(p, s.replace(m[0], m[0] + 'window.__PXI={L,get begin(){return begin}};')); log.push(p + ' · integrity hook');
  }
  { const p = '/qudurat/cards/deck.json', d = JSON.parse(SB.getT(p)), N = JSON.parse(delta.__cards__); delete delta.__cards__;
    if (!d.decks.find(x => x.id === N.deck.id)) { d.decks.push(N.deck); const have = new Set(d.cards.map(c => c.id)); d.cards = d.cards.concat(N.cards.filter(c => !have.has(c.id))); SB.setT(p, JSON.stringify(d)); log.push('cards +' + N.cards.length) } else log.push('cards already') }
  { const b = SB.getT('/qudurat/bank/index.html'), m = /<script id="data" type="application\/json">([\s\S]*?)<\/script>/.exec(b); SB.setT('/assets/qfigs.json', JSON.stringify(JSON.parse(m[1]).figs)); log.push('qfigs') }
  SB.setT('/sw.js', SB.getT('/sw.js').replace(/const V='sawab-v\d+';/, "const V='sawab-v29';"));
  for (const [p, t] of Object.entries(delta)) { SB.setT(p, t); log.push('file ' + p) }
  for (const p of [AC, '/assets/sawab-resume.js']) { try { new Function(SB.getT(p)) } catch (er) { bad.push(p + ' ' + er.message) } }
  for (const e of ['gat', 'saat', 'ap']) { const d = new DOMParser().parseFromString(SB.getT('/' + e + '/mock/index.html'), 'text/html'); [...d.scripts].filter(s => !s.src && (!s.type || s.type === 'text/javascript')).forEach((s, k) => { try { new Function(s.textContent) } catch (er) { bad.push(e + '#' + k + ' ' + er.message) } }) }
  return { log, miss, bad, files: SB.files.size, gate: SB.files.has('/_worker.js') };
};
