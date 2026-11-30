/* v30: quick wins. Run after SB.crawl() + extras fetch. delta = {path: text}. */
window.SB_APPLY6 = (delta) => {
  const log = [], bad = [];
  for (const [p, t] of Object.entries(delta)) { SB.setT(p, t); log.push(p) }
  for (const p of Object.keys(delta)) if (p.endsWith('.js') && p !== '/_worker.js') { try { new Function(SB.getT(p)) } catch (e) { bad.push(p + ' ' + e.message) } }
  return { n: log.length, bad };
};
