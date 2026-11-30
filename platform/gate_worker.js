/* Sawab section gate (Cloudflare Pages advanced mode). Runs only on the paths in _routes.json.
   A section page is served only when the "sawab_pass" cookie carries a valid pass, signed by the Sawab API,
   that lists that section. Everything else on the site is served as plain static files. */
const PUB = {"kty":"EC","crv":"P-256","x":"P3-4SostlxA8sZEhQmnrkDLPkuYyHhh9QHMnPmiPpaM","y":"jIDD7LGNl7dRzYssd-HXz1hiFW9TA535KVXjZJmpPbo"};
const SECTIONS = ['sat', 'saat', 'gat', 'qudurat', 'ap'];
const b64u = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4)), c => c.charCodeAt(0));
let key = null;
async function check(req, sec) {
  const m = (req.headers.get('Cookie') || '').match(/(?:^|;\s*)sawab_pass=([^;]+)/);
  if (!m) return 'signin';
  const [body, sg] = m[1].split('.');
  if (!sg) return 'signin';
  try {
    key = key || await crypto.subtle.importKey('jwk', PUB, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']);
    const ok = await crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, key, b64u(sg), new TextEncoder().encode(body));
    if (!ok) return 'signin';
    const p = JSON.parse(new TextDecoder().decode(b64u(body)));
    if (!p.e || p.e < Date.now()) return 'expired';
    if (p.s === '*' || String(p.s).split(',').includes(sec)) return true;
    return 'locked';
  } catch (e) { return 'signin'; }
}
export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const sec = url.pathname.split('/')[1];
    if (!SECTIONS.includes(sec) || url.pathname.startsWith('/ap/vendor/')) return env.ASSETS.fetch(req);
    const ok = await check(req, sec);
    if (ok !== true) {
      const page = (req.headers.get('Accept') || '').includes('text/html') || /\/$|\.html$/.test(url.pathname);
      if (!page) return new Response('Sign in to Sawab to open this section.', { status: 403, headers: { 'Cache-Control': 'no-store' } });
      return new Response(null, { status: 302, headers: { Location: '/?need=' + sec + '&why=' + ok + '&to=' + encodeURIComponent(url.pathname + url.search), 'Cache-Control': 'no-store' } });
    }
    const res = await env.ASSETS.fetch(req);
    const out = new Response(res.body, res);
    out.headers.set('Cache-Control', 'private, no-store');
    return out;
  },
};
