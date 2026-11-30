/* after SB.crawl(): fetch JS-only-linked pages, plural fix in Trap-Buster, cache bump, add delta files, syntax check. */
window.SB_APPLY4 = async (delta) => {
  const log = [], miss = [], bad = [];
  const extra = ['/me/', '/a/', '/teacher/tools/', '/qudurat/gen/', '/sat/gen/', '/exams/', '/exams/sat/', '/exams/saat/', '/exams/gat/', '/exams/qudurat/', '/exams/ap/', '/sitemap.xml', '/robots.txt', '/assets/sawab-gen.js', '/assets/sawab-gen.css', '/assets/sawab-plus.js', '/assets/sawab-plus.css', '/assets/sawab-resume.js'];
  for (const p of extra) { const r = await fetch(p, { redirect: 'manual', cache: 'no-store' }); if (r.status !== 200) { miss.push(p + ':' + (r.status || r.type)); continue } SB.files.set(p.endsWith('/') ? p + 'index.html' : p, new Uint8Array(await r.arrayBuffer())) }
  const A = "+n+(A_?' أخطاء':' mistakes')+", B = "+(A_?String(n).replace(/\\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d])+(n==1?' خطأ':n==2?' خطآن':' أخطاء'):n+(n==1?' mistake':' mistakes'))+";
  for (const e of ['sat', 'saat', 'gat', 'ap', 'qudurat']) {
    const p = '/' + e + '/guided/index.html', s = SB.getT(p);
    if (s.includes(B)) { log.push(p + ' already'); continue }
    if (s.split(A).length !== 2) throw new Error(p + ': plural anchor'); SB.setT(p, s.replace(A, () => B)); log.push(p + ' plural');
  }
  SB.setT('/sw.js', SB.getT('/sw.js').replace(/const V='sawab-v\d+';/, "const V='sawab-v28';"));
  SB.setT('/assets/sawab-account.js', SB.getT('/assets/sawab-account.js').replace(/sawab-plus\.(js|css)\?v=\d+/g, 'sawab-plus.$1?v=28'));
  for (const [p, t] of Object.entries(delta)) { SB.setT(p, t); log.push('file ' + p) }
  for (const e of ['sat', 'saat', 'gat', 'ap', 'qudurat']) { const d = new DOMParser().parseFromString(SB.getT('/' + e + '/guided/index.html'), 'text/html'); [...d.scripts].filter(s => !s.src && (!s.type || s.type === 'text/javascript')).forEach((s, k) => { try { new Function(s.textContent) } catch (er) { bad.push(e + '#' + k + ' ' + er.message) } }) }
  for (const p of ['/assets/sawab-plus.js', '/assets/sawab-gen.js', '/assets/sawab-account.js']) { try { new Function(SB.getT(p)) } catch (er) { bad.push(p + ' ' + er.message) } }
  return { log, miss, bad, files: SB.files.size, gate: SB.files.has('/_worker.js') };
};
