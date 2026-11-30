/* v26 incremental patch, run in the build tab after SB.crawl(): window.__delta = {path: text}. */
window.SB_APPLY2 = (delta) => {
  const log = [];
  const ed = (p, a, b, why) => { const s = SB.getT(p); if (!s) throw new Error('missing ' + p); if (s.includes(b)) { log.push(p + ' · already ' + why); return } const n = s.split(a).length - 1; if (n !== 1) throw new Error(p + ': anchor x' + n + ' (' + why + ')'); SB.setT(p, s.replace(a, () => b)); log.push(p + ' · ' + why) };
  const RS = "window.__RS={get S(){return S},set S(v){S=v},get render(){return render},get tick(){return tick}};\n";
  ed('/qudurat/mock/index.html', "window.__QM={quotas,buildSet,estimate,IT,get S(){return S}};", RS + "window.__QM={quotas,buildSet,estimate,IT,get S(){return S}};", 'resume hook');
  ed('/saat/mock/index.html', "window.__PX={title:'SAAT Lab mock exam'", RS + "window.__PX={title:'SAAT Lab mock exam'", 'resume hook');
  ed('/gat/mock/index.html', "window.__PX={title:'GAT Atelier mock exam'", RS + "window.__PX={title:'GAT Atelier mock exam'", 'resume hook');
  ed('/ap/mock/index.html', "window.__PX={title:'AP Precalc mixed mock'", RS + "window.__PX={title:'AP Precalc mixed mock'", 'resume hook');
  ed('/sat/mock/index.html', "window.__sat={PROC,S,presetFrom,makeExam};", "window.__sat={PROC,S,presetFrom,makeExam,get EXAM(){return EXAM},set EXAM(v){EXAM=v},get render(){return render},get tick(){return tick}};", 'resume hook');
  const HINT_ADD = "\n  if(it.s&&it.s.length){const A_=document.documentElement.lang==='ar';h.push((A_?'<b>الحل كاملًا:</b> ':'<b>Full solution:</b> ')+it.s.join(' ')+(it.k?(A_?' <em>الفخ: ':' <em>Trap: ')+it.k+'</em>':''))}";
  const HINT_A = "else if(it.s&&it.s.length>1)h.push(`The first step: ${it.s[0]}`);\n  return h;";
  const HINT_B = "else if(it.s&&it.s.length>1)h.push(`The first step: ${it.s[0]}`);\n  if(it.s&&it.s.length){const A_=document.documentElement.lang==='ar';h.push((A_?'<b>الحل كاملًا:</b> ':'<b>Full solution:</b> ')+it.s.join(' ')+(it.k?(A_?' <em>الفخ: ':' <em>Trap: ')+it.k+'</em>':''))}\n  return h;";
  const TB = `function trapIntro(){
  const A_=document.documentElement.lang==='ar',E_=Object.entries(NB.l).filter(([id])=>BY[id]);if(E_.length<1)return;
  const ic=(id,v)=>(v&&v.c)||(BY[id].kc||[])[0]||'',cnt={};E_.forEach(([id,v])=>{const c=ic(id,v);cnt[c]=(cnt[c]||0)+1});
  const top=Object.entries(cnt).sort((a,b)=>b[1]-a[1]).slice(0,3),want=new Set(top.map(t=>t[0]));
  const nm=c=>{try{return (typeof ideaName==='function'&&ideaName(c))||c}catch(e){return c}};
  const mine=E_.filter(([id,v])=>want.has(ic(id,v))).map(([id])=>id);
  const more=Object.keys(BY).filter(id=>!NB.l[id]&&want.has((BY[id].kc||[])[0])).map(id=>[Math.random(),id]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
  const pick=mine.slice(0,5).concat(more).concat(mine.slice(5)).slice(0,10);
  const rows=top.map(([c,n])=>'<li style="margin:6px 0"><b>'+nm(c)+'</b> · '+n+(A_?' أخطاء':' mistakes')+'</li>').join('');
  app.innerHTML='<div class="wrap">'+head()+'<section style="max-width:720px;margin:24px auto;padding:22px;border:1px solid rgba(127,127,127,.35);border-radius:18px"><div style="font-size:.8rem;letter-spacing:.08em;opacity:.7">'+(A_?'صائد الفخاخ':'TRAP-BUSTER')+'</div><h2 style="margin:.3em 0">'+(A_?'أكثر الأفكار التي توقعك في الفخ':'The ideas that trap you most')+'</h2><ol style="padding-inline-start:1.3em">'+rows+'</ol><p style="opacity:.8">'+(A_?'تدريب من '+pick.length+' أسئلة على هذه الأفكار: أخطاؤك السابقة أولًا ثم أسئلة جديدة. حلّ السؤال مرتين صحيحًا ليخرج من دفتر الأخطاء.':'A '+pick.length+'-question drill on these ideas: your past misses first, then fresh questions. Solve a question right twice and it leaves your notebook.')+'</p><div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" id="tbs">'+(A_?'ابدأ التدريب':'Start the drill')+'</button><button class="ghost" id="tbb">'+(A_?'رجوع':'Back')+'</button></div></section></div>';
  document.getElementById('tbb').onclick=home;
  document.getElementById('tbs').onclick=()=>{S={mode:'redo',G:{label:A_?'صائد الفخاخ':'Trap-Buster'},steps:[],i:0,t0:Date.now(),nPairs:pick.length,nInd:0,xp:0};pick.forEach((id,k)=>S.steps.push(mkStep('t',BY[id],k)));go()};
  try{mj()}catch(e){}window.scrollTo(0,0);
}
window.__TB={trapIntro};
function redoStart(){`;
  for (const e of ['sat', 'saat', 'gat', 'ap', 'qudurat']) {
    const p = '/' + e + '/guided/index.html';
    { const s = SB.getT(p), i = s.indexOf('function hints(s)'), j = s.indexOf('\n  return h;', i);
      if (s.includes("h.push((A_?'<b>الحل كاملًا:")) log.push(p + ' · already ladder');
      else { if (i < 0 || j < 0 || j - i > 1200) throw new Error(p + ': hints() not found'); SB.setT(p, s.slice(0, j) + HINT_ADD + s.slice(j)); log.push(p + ' · hint ladder step 3') } }
    ed(p, 'function redoStart(){', TB, 'trap-buster');
  }
  ed('/sw.js', "const V='sawab-v25';", "const V='sawab-v26';", 'cache v26');
  ed('/assets/sawab-account.js', "sawab-plus.js?v=25", "sawab-plus.js?v=26", 'plus js v26');
  ed('/assets/sawab-account.js', "sawab-plus.css?v=25", "sawab-plus.css?v=26", 'plus css v26');
  for (const [p, t] of Object.entries(delta)) { SB.setT(p, t); log.push('file ' + p) }
  // syntax check of every inline classic script on the changed pages
  const bad = [];
  for (const p of ['/qudurat/mock/index.html', '/saat/mock/index.html', '/gat/mock/index.html', '/ap/mock/index.html', '/sat/mock/index.html', '/sat/guided/index.html', '/saat/guided/index.html', '/gat/guided/index.html', '/ap/guided/index.html', '/qudurat/guided/index.html']) {
    const d = new DOMParser().parseFromString(SB.getT(p), 'text/html');
    [...d.scripts].filter(s => !s.src && (!s.type || s.type === 'text/javascript')).forEach((s, k) => { try { new Function(s.textContent) } catch (e) { bad.push(p + '#' + k + ' ' + e.message) } });
  }
  for (const p of Object.keys(delta)) if (p.endsWith('.js')) { try { new Function(SB.getT(p)) } catch (e) { bad.push(p + ' ' + e.message) } }
  return { log, bad };
};
