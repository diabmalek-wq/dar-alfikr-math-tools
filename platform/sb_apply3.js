/* after SB.crawl(): fetch the pages the crawler cannot discover, rename the Trap-Buster hook, add delta files. */
window.SB_APPLY3 = async (delta) => {
  const log = [], miss = [];
  const extra = ['/me/', '/a/', '/teacher/tools/', '/qudurat/gen/', '/sat/gen/', '/exams/', '/exams/sat/', '/exams/saat/', '/exams/gat/', '/exams/qudurat/', '/exams/ap/', '/sitemap.xml', '/robots.txt', '/assets/sawab-gen.js', '/assets/sawab-gen.css', '/assets/sawab-plus.js', '/assets/sawab-plus.css', '/assets/sawab-resume.js'];
  for (const p of extra) { const r = await fetch(p, { redirect: 'manual', cache: 'no-store' }); if (r.status !== 200) { miss.push(p + ':' + (r.status || r.type)); continue } SB.files.set(p.endsWith('/') ? p + 'index.html' : p, new Uint8Array(await r.arrayBuffer())) }
  for (const e of ['sat', 'saat', 'gat', 'ap', 'qudurat']) {
    const p = '/' + e + '/guided/index.html', s = SB.getT(p);
    if (s.includes('window.__TB={trapIntro};')) { log.push(p + ' already'); continue }
    if (s.split('window.__GP={trapIntro};').length !== 2) throw new Error(p + ': hook anchor');
    SB.setT(p, s.replace('window.__GP={trapIntro};', 'window.__TB={trapIntro};')); log.push(p + ' hook renamed');
  }
  const sw = SB.getT('/sw.js'); SB.setT('/sw.js', sw.replace(/const V='sawab-v\d+';/, "const V='sawab-v27';"));
  const ac = SB.getT('/assets/sawab-account.js'); SB.setT('/assets/sawab-account.js', ac.replace(/sawab-plus\.(js|css)\?v=\d+/g, 'sawab-plus.$1?v=27'));
  for (const [p, t] of Object.entries(delta)) { SB.setT(p, t); log.push('file ' + p) }
  const bad = [];
  for (const e of ['sat', 'saat', 'gat', 'ap', 'qudurat']) { const d = new DOMParser().parseFromString(SB.getT('/' + e + '/guided/index.html'), 'text/html'); [...d.scripts].filter(s => !s.src && (!s.type || s.type === 'text/javascript')).forEach((s, k) => { try { new Function(s.textContent) } catch (er) { bad.push(e + '#' + k + ' ' + er.message) } }) }
  try { new Function(SB.getT('/assets/sawab-plus.js')) } catch (er) { bad.push('plus ' + er.message) }
  return { log, miss, bad, files: SB.files.size };
};
