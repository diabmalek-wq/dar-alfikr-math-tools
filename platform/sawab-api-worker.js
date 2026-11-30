// Sawab API — Cloudflare Worker + D1. Single file, no dependencies (paste into the dashboard editor).
// Bindings: DB (D1 database). Variables: GOOGLE_CLIENT_ID, TEACHERS (comma-separated emails), ORIGINS (comma-separated).
// Optional DEV=1 only for local testing (accepts "dev:<email>:<name>" as a token). Never set DEV in production.

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY AUTOINCREMENT, sub TEXT UNIQUE, email TEXT, name TEXT, pic TEXT, grp TEXT DEFAULT 'Unassigned', role TEXT DEFAULT 'student', created INTEGER, last INTEGER)`,
  `CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY, uid INTEGER, exp INTEGER)`,
  `CREATE TABLE IF NOT EXISTS events(id INTEGER PRIMARY KEY AUTOINCREMENT, uid INTEGER, exam TEXT, gid TEXT, item TEXT, kind TEXT, ok INTEGER, tries INTEGER, hint INTEGER, kit INTEGER, lvl INTEGER, kc TEXT, ms INTEGER, t INTEGER)`,
  `CREATE INDEX IF NOT EXISTS ev_uid ON events(uid, t)`,
  `CREATE TABLE IF NOT EXISTS state(uid INTEGER, exam TEXT, data TEXT, updated INTEGER, PRIMARY KEY(uid, exam))`,
  `CREATE TABLE IF NOT EXISTS groups(name TEXT PRIMARY KEY, created INTEGER)`,
  `CREATE TABLE IF NOT EXISTS links(token TEXT PRIMARY KEY, uid INTEGER, created INTEGER)`,
];
const EXAMS = ['sat', 'saat', 'gat', 'ap'];
const DAY = 86400000;

let schemaReady = false;
async function ensureSchema(env) {
  if (schemaReady) return;
  await env.DB.batch(SCHEMA.map(s => env.DB.prepare(s)));
  schemaReady = true;
}

function cors(req, env) {
  const o = req.headers.get('Origin') || '';
  const allow = (env.ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean);
  const ok = allow.includes(o) || /^http:\/\/localhost(:\d+)?$/.test(o) || /\.sawabmath\.pages\.dev$/.test(o.replace(/^https:\/\//, ''));
  return {
    'Access-Control-Allow-Origin': ok ? o : (allow[0] || '*'),
    'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type,Authorization',
    'Access-Control-Max-Age': '86400', 'Vary': 'Origin',
  };
}
const J = (data, status, h) => new Response(JSON.stringify(data), { status: status || 200, headers: { 'Content-Type': 'application/json', ...h } });

/* ---------- Google ID token verification (RS256 against Google's public keys) ---------- */
let jwks = null, jwksAt = 0;
const b64u = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4)), c => c.charCodeAt(0));
async function verifyGoogle(token, env) {
  const [h, p, sg] = token.split('.');
  if (!sg) throw new Error('bad token');
  const head = JSON.parse(new TextDecoder().decode(b64u(h)));
  const pay = JSON.parse(new TextDecoder().decode(b64u(p)));
  if (!jwks || Date.now() - jwksAt > 3600e3) { jwks = (await (await fetch('https://www.googleapis.com/oauth2/v3/certs')).json()).keys; jwksAt = Date.now(); }
  const jwk = jwks.find(k => k.kid === head.kid);
  if (!jwk) throw new Error('unknown key');
  const key = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
  const ok = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, b64u(sg), new TextEncoder().encode(h + '.' + p));
  if (!ok) throw new Error('bad signature');
  if (!['accounts.google.com', 'https://accounts.google.com'].includes(pay.iss)) throw new Error('bad issuer');
  if (pay.aud !== env.GOOGLE_CLIENT_ID) throw new Error('bad audience');
  if (pay.exp * 1000 < Date.now()) throw new Error('expired');
  if (!pay.email_verified) throw new Error('email not verified');
  return { sub: pay.sub, email: pay.email.toLowerCase(), name: pay.name || pay.email, pic: pay.picture || '' };
}
const isTeacher = (env, email) => (env.TEACHERS || '').toLowerCase().split(',').map(s => s.trim()).includes((email || '').toLowerCase());
const rnd = () => [...crypto.getRandomValues(new Uint8Array(24))].map(b => b.toString(16).padStart(2, '0')).join('');

async function userFrom(req, env) {
  const a = req.headers.get('Authorization') || '';
  const tok = a.replace(/^Bearer\s+/i, '');
  if (!tok) return null;
  const r = await env.DB.prepare('SELECT u.* FROM sessions s JOIN users u ON u.id=s.uid WHERE s.token=? AND s.exp>?').bind(tok, Date.now()).first();
  return r || null;
}

/* ---------- merge two progress snapshots (the side with more evidence wins, per idea / topic) ---------- */
function mergeState(a, b) {
  a = a || {}; b = b || {};
  const out = { ad: { i: {}, g: {} }, kit: {}, gp: {}, hist: [] };
  const pick = (x, y, n) => (!x ? y : !y ? x : (n(y) > n(x) ? y : x));
  for (const part of ['i', 'g']) {
    const A = (a.ad || {})[part] || {}, B = (b.ad || {})[part] || {};
    for (const k of new Set([...Object.keys(A), ...Object.keys(B)])) {
      const v = pick(A[k], B[k], z => z.n || 0);
      if (part === 'g' && A[k] && B[k]) v.placed = Math.max(A[k].placed || 0, B[k].placed || 0) || undefined;
      out.ad[part][k] = v;
    }
  }
  const KA = a.kit || {}, KB = b.kit || {};
  for (const k of new Set([...Object.keys(KA), ...Object.keys(KB)])) out.kit[k] = pick(KA[k], KB[k], z => (z.r || 0) + (z.w || 0));
  const GA = a.gp || {}, GB = b.gp || {};
  for (const k of new Set([...Object.keys(GA), ...Object.keys(GB)])) {
    const x = GA[k], y = GB[k];
    if (!x || !y) { out.gp[k] = x || y; continue; }
    out.gp[k] = { ...x, ...y, best: Math.max(x.best || 0, y.best || 0), n: Math.max(x.n || 0, y.n || 0), date: (x.date || '') > (y.date || '') ? x.date : y.date,
      last: (x.date || '') > (y.date || '') ? x.last : y.last, seen: [...new Set([...(x.seen || []), ...(y.seen || [])])].slice(-400) };
  }
  const seen = new Set();
  for (const h of [...(a.hist || []), ...(b.hist || [])]) { const s = JSON.stringify(h); if (!seen.has(s)) { seen.add(s); out.hist.push(h); } }
  out.hist = out.hist.slice(-200);
  const en = mergeEn(a.en, b.en); if (en) out.en = en;
  const nb = mergeNb(a.nb, b.nb); if (nb) out.nb = nb;
  return out;
}
/* engagement (XP, streak, badges) and the mistake notebook */
function mergeEn(x, y) {
  if (!x || !y) return x || y || null;
  const o = { ...x, ...y }; o.xp = Math.max(x.xp || 0, y.xp || 0);
  const D = {}, dx = x.days || {}, dy = y.days || {};
  for (const k of new Set([...Object.keys(dx), ...Object.keys(dy)])) D[k] = { x: Math.max((dx[k] || {}).x || 0, (dy[k] || {}).x || 0) };
  o.days = Object.fromEntries(Object.entries(D).sort().slice(-120));
  const sx = x.st || {}, sy = y.st || {}; o.st = { ...((sy.last || '') >= (sx.last || '') ? sy : sx) }; o.st.best = Math.max(sx.best || 0, sy.best || 0, o.st.n || 0);
  o.bd = { ...(y.bd || {}) }; for (const [k, v] of Object.entries(x.bd || {})) o.bd[k] = Math.min(v, o.bd[k] || v);
  o.c = { ...(x.c || {}), ...(y.c || {}) }; for (const k of Object.keys(o.c)) if (typeof o.c[k] === 'number') o.c[k] = Math.max((x.c || {})[k] || 0, (y.c || {})[k] || 0);
  o.d5 = Object.fromEntries(Object.entries({ ...(x.d5 || {}), ...(y.d5 || {}) }).sort().slice(-60));
  o.goal = y.goal || x.goal || 200;
  o.rd = { ...(x.rd || {}), ...(y.rd || {}) }; o.ex = { ...(x.ex || {}), ...(y.ex || {}) };
  return o;
}
function mergeNb(x, y) {
  if (!x || !y) return x || y || null;
  const X = { ...(x.x || {}) }; for (const [k, v] of Object.entries(y.x || {})) X[k] = Math.max(v, X[k] || 0);
  const l = {};
  for (const s of [x.l || {}, y.l || {}]) for (const [k, v] of Object.entries(s)) { if (X[k] && X[k] >= v.t) continue; const c = l[k]; if (!c || v.t > c.t || (v.t === c.t && (v.fix || 0) > (c.fix || 0))) l[k] = v; }
  return { l, x: Object.fromEntries(Object.entries(X).sort((a, b) => b[1] - a[1]).slice(0, 500)) };
}

/* ---------- week maths in Saudi time (UTC+3), weeks start on Sunday ---------- */
const KSA = 3 * 3600e3;
const ksaDay = t => new Date(t + KSA).toISOString().slice(0, 10);
const ksaWeekStart = () => { const r = new Date(Date.now() + KSA); return new Date(r.getTime() - r.getUTCDay() * DAY).toISOString().slice(0, 10); };
const bestEn = rows => { let b = null; for (const r of rows) { const e = JSON.parse(r.data || '{}').en; if (e && (!b || (e.xp || 0) > (b.xp || 0))) b = e; } return b; };
const shortName = n => { const p = String(n || '').trim().split(/\s+/); return p[0] + (p[1] ? ' ' + p[1][0] + '.' : ''); };

/* the weekly report: last 7 days of practice for one student */
async function buildReport(env, uid) {
  const u = await env.DB.prepare('SELECT id,name,grp,last FROM users WHERE id=?').bind(uid).first();
  if (!u) return null;
  const states = (await env.DB.prepare('SELECT exam,data,updated FROM state WHERE uid=?').bind(uid).all()).results;
  const since = Date.now() - 7 * DAY;
  const ev = (await env.DB.prepare('SELECT exam,gid,kind,ok,kc,ms,t FROM events WHERE uid=? AND t>? ORDER BY t').bind(uid, since).all()).results;
  const days = []; for (let i = 6; i >= 0; i--) days.push({ d: ksaDay(Date.now() - i * DAY), n: 0, ok: 0, ms: 0 });
  const byD = Object.fromEntries(days.map(d => [d.d, d]));
  const idea = {}, ex = {};
  for (const e of ev) {
    const d = byD[ksaDay(e.t)]; if (d) { d.n++; d.ok += e.ok; d.ms += Math.min(e.ms || 0, 300000); }
    const x = ex[e.exam] || (ex[e.exam] = { n: 0, ok: 0 }); x.n++; x.ok += e.ok;
    const c = (e.kc || '').split(',')[0]; if (c) { const k = e.exam + ':' + c; const r = idea[k] || (idea[k] = { exam: e.exam, c, n: 0, w: 0 }); r.n++; if (!e.ok) r.w++; }
  }
  const trouble = Object.values(idea).filter(r => r.w >= 2 && r.w / r.n >= 0.4).sort((a, b) => b.w - a.w || b.w / b.n - a.w / a.n).slice(0, 3);
  const strong = Object.values(idea).filter(r => r.n >= 3 && r.w === 0).sort((a, b) => b.n - a.n).slice(0, 3);
  const en = bestEn(states) || {}, sum = summarise(states), wk = ksaDay(Date.now() - 6 * DAY);
  const exams = {};
  for (const [k, v] of Object.entries(sum)) {
    const mast = Object.values(v.ideas).filter(i => i.mastered).length, seen = Object.values(v.ideas).filter(i => i.n).length;
    if (!seen && !(ex[k] || {}).n) continue;
    exams[k] = { rd: v.rd ? v.rd.p : null, exd: v.exd, mast, seen, nb: v.nb, n: (ex[k] || {}).n || 0, ok: (ex[k] || {}).ok || 0, hist: (v.hist || []).slice(-3) };
  }
  const tot = days.reduce((a, d) => ({ n: a.n + d.n, ok: a.ok + d.ok, ms: a.ms + d.ms }), { n: 0, ok: 0, ms: 0 });
  return { name: String(u.name || '').split(' ')[0], grp: u.grp, from: days[0].d, to: days[6].d, days, tot, exams, trouble, strong,
    en: { xp: en.xp || 0, wk: Object.entries(en.days || {}).filter(([k]) => k >= wk).reduce((a, [, v]) => a + (v.x || 0), 0), n: (en.st || {}).n || 0, best: (en.st || {}).best || 0, last: (en.st || {}).last || '',
      d5: Object.keys(en.d5 || {}).filter(k => k >= wk).length, badges: Object.keys(en.bd || {}).length, goal: en.goal || 200 } };
}

/* ---------- teacher analytics ---------- */
const sig = x => 1 / (1 + Math.exp(-x));
const LEVEL = t => t < -0.5 ? 'Foundation' : t < 0.35 ? 'Developing' : t < 1.05 ? 'Secure' : 'Advanced';
function summarise(stateRows) {
  const out = {};
  for (const r of stateRows) {
    const d = JSON.parse(r.data || '{}');
    const g = (d.ad || {}).g || {}, i = (d.ad || {}).i || {};
    const topics = {};
    for (const [k, v] of Object.entries(g)) if ((v.n || 0) >= 3 || v.placed) topics[k] = { level: LEVEL(v.t || 0), t: +(v.t || 0).toFixed(2), n: v.n || 0, placed: !!v.placed };
    const ideas = {};
    for (const [k, v] of Object.entries(i)) ideas[k] = { m: Math.round(sig(v.t || 0) * 100), n: v.n || 0, mastered: (v.n || 0) >= 3 && sig(v.t || 0) >= 0.75 };
    const en = d.en || null, wk = new Date(Date.now() - 6 * 864e5).toISOString().slice(0, 10);
    const eng = en ? { xp: en.xp || 0, wk: Object.entries(en.days || {}).filter(([k]) => k >= wk).reduce((a, [, v]) => a + (v.x || 0), 0), n: (en.st || {}).n || 0, best: (en.st || {}).best || 0, last: (en.st || {}).last || '', d5: (en.c || {}).d5 || 0, badges: Object.keys(en.bd || {}).length } : null;
    out[r.exam] = { eng, rd: ((en || {}).rd || {})[r.exam] || null, exd: (((en || {}).ex || {})[r.exam] || {}).date || '', nb: Object.keys((d.nb || {}).l || {}).length, topics, ideas, best: Object.fromEntries(Object.entries(d.gp || {}).filter(([k]) => !k.includes('@')).map(([k, v]) => [k, v.best])), hist: (d.hist || []).slice(-20), updated: r.updated };
  }
  return out;
}

export default {
  async fetch(req, env) {
    const H = cors(req, env);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: H });
    const url = new URL(req.url), P = url.pathname.replace(/\/+$/, '') || '/';
    try {
      await ensureSchema(env);
      if (P === '/' ) return J({ ok: true, service: 'sawab-api' }, 200, H);
      if (P === '/config') return J({ clientId: env.GOOGLE_CLIENT_ID || '' }, 200, H);

      /* sign in */
      if (P === '/auth/google' && req.method === 'POST') {
        const { credential } = await req.json();
        let g;
        if (env.DEV === '1' && /^dev:/.test(credential || '')) { const [, email, name] = credential.split(':'); g = { sub: 'dev-' + email, email, name, pic: '' }; }
        else g = await verifyGoogle(credential || '', env);
        const now = Date.now(), role = isTeacher(env, g.email) ? 'teacher' : 'student';
        await env.DB.prepare(`INSERT INTO users(sub,email,name,pic,role,created,last) VALUES(?,?,?,?,?,?,?)
          ON CONFLICT(sub) DO UPDATE SET email=excluded.email,name=excluded.name,pic=excluded.pic,role=excluded.role,last=excluded.last`)
          .bind(g.sub, g.email, g.name, g.pic, role, now, now).run();
        const u = await env.DB.prepare('SELECT * FROM users WHERE sub=?').bind(g.sub).first();
        const token = rnd();
        await env.DB.prepare('INSERT INTO sessions(token,uid,exp) VALUES(?,?,?)').bind(token, u.id, now + 60 * DAY).run();
        return J({ token, user: { name: u.name, email: u.email, pic: u.pic, role: u.role, grp: u.grp } }, 200, H);
      }

      /* weekly report through a private link the student chose to share (no sign-in) */
      if (P === '/report' && url.searchParams.get('k')) {
        const l = await env.DB.prepare('SELECT uid FROM links WHERE token=?').bind(url.searchParams.get('k')).first();
        if (!l) return J({ error: 'This link was switched off or does not exist.' }, 404, H);
        return J(await buildReport(env, l.uid) || { error: 'not found' }, 200, H);
      }

      const me = await userFrom(req, env);
      if (!me) return J({ error: 'sign in' }, 401, H);

      if (P === '/me') return J({ name: me.name, email: me.email, pic: me.pic, role: me.role, grp: me.grp }, 200, H);
      if (P === '/auth/logout' && req.method === 'POST') { await env.DB.prepare('DELETE FROM sessions WHERE token=?').bind((req.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '')).run(); return J({ ok: true }, 200, H); }

      /* student progress: push events and the device snapshot, get the merged snapshot back */
      if (P === '/sync' && req.method === 'POST') {
        const body = await req.json(); const exam = body.exam; if (!EXAMS.includes(exam)) return J({ error: 'exam' }, 400, H);
        const now = Date.now();
        const ev = (body.events || []).slice(0, 200);
        if (ev.length) await env.DB.batch(ev.map(e => env.DB.prepare('INSERT INTO events(uid,exam,gid,item,kind,ok,tries,hint,kit,lvl,kc,ms,t) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)')
          .bind(me.id, exam, String(e.gid || '').slice(0, 60), String(e.item || '').slice(0, 40), String(e.kind || '').slice(0, 2), e.ok ? 1 : 0, e.tries | 0, e.hint | 0, e.kit ? 1 : 0, e.lvl | 0, (e.kc || []).join(',').slice(0, 120), e.ms | 0, e.t || now)));
        const row = await env.DB.prepare('SELECT data FROM state WHERE uid=? AND exam=?').bind(me.id, exam).first();
        const merged = mergeState(row ? JSON.parse(row.data) : null, body.state || null);
        const data = JSON.stringify(merged);
        if (data.length > 900000) return J({ error: 'too large' }, 413, H);
        await env.DB.prepare('INSERT INTO state(uid,exam,data,updated) VALUES(?,?,?,?) ON CONFLICT(uid,exam) DO UPDATE SET data=excluded.data,updated=excluded.updated').bind(me.id, exam, data, now).run();
        await env.DB.prepare('UPDATE users SET last=? WHERE id=?').bind(now, me.id).run();
        return J({ ok: true, state: merged }, 200, H);
      }
      if (P === '/state') {
        const exam = url.searchParams.get('exam');
        const row = await env.DB.prepare('SELECT data FROM state WHERE uid=? AND exam=?').bind(me.id, exam).first();
        return J({ state: row ? JSON.parse(row.data) : null }, 200, H);
      }

      if (P === '/report/me') return J(await buildReport(env, me.id), 200, H);
      if (P === '/report/link' && req.method === 'POST') {
        let l = await env.DB.prepare('SELECT token FROM links WHERE uid=?').bind(me.id).first();
        if (!l) { l = { token: rnd() }; await env.DB.prepare('INSERT INTO links(token,uid,created) VALUES(?,?,?)').bind(l.token, me.id, Date.now()).run(); }
        return J({ token: l.token }, 200, H);
      }
      if (P === '/report/revoke' && req.method === 'POST') { await env.DB.prepare('DELETE FROM links WHERE uid=?').bind(me.id).run(); return J({ ok: true }, 200, H); }

      /* group league: weekly XP (effort), opt-in, first name + initial, top 10 */
      if (P === '/board') {
        if (!me.grp || me.grp === 'Unassigned') return J({ grp: null }, 200, H);
        const rows = (await env.DB.prepare("SELECT u.id,u.name,s.data FROM users u JOIN state s ON s.uid=u.id WHERE u.grp=? AND u.role='student'").bind(me.grp).all()).results;
        const by = {}; for (const r of rows) (by[r.id] = by[r.id] || { name: r.name, rows: [] }).rows.push(r);
        const ws = ksaWeekStart(); const list = [];
        for (const [id, v] of Object.entries(by)) {
          const en = bestEn(v.rows); if (!en || !en.lg) continue;
          const xp = Object.entries(en.days || {}).filter(([k]) => k >= ws).reduce((a, [, d]) => a + (d.x || 0), 0);
          list.push({ id: +id, name: shortName(v.name), xp });
        }
        list.sort((a, b) => b.xp - a.xp || a.name.localeCompare(b.name));
        list.forEach((x, i) => { x.rank = i + 1; x.me = x.id === me.id; });
        const mine = list.find(x => x.me);
        return J({ grp: me.grp, week: ws, n: list.length, rows: list.slice(0, 10).map(({ id, ...x }) => x), me: mine ? { rank: mine.rank, xp: mine.xp } : null }, 200, H);
      }

      /* ---------- teacher only ---------- */
      if (!P.startsWith('/admin')) return J({ error: 'not found' }, 404, H);
      if (me.role !== 'teacher') return J({ error: 'teacher only' }, 403, H);

      if (P === '/admin/overview') {
        const users = (await env.DB.prepare("SELECT id,name,email,pic,grp,last,created FROM users WHERE role='student' ORDER BY grp,name").all()).results;
        const states = (await env.DB.prepare('SELECT uid,exam,data,updated FROM state').all()).results;
        const since = Date.now() - 7 * DAY;
        const act = (await env.DB.prepare('SELECT uid, COUNT(*) n, SUM(ok) c, SUM(ms) ms FROM events WHERE t>? GROUP BY uid').bind(since).all()).results;
        const A = Object.fromEntries(act.map(a => [a.uid, a]));
        const byU = {};
        for (const s of states) (byU[s.uid] = byU[s.uid] || []).push(s);
        const groups = (await env.DB.prepare('SELECT name FROM groups ORDER BY name').all()).results.map(g => g.name);
        return J({ groups, students: users.map(u => ({ ...u, week: A[u.id] || { n: 0, c: 0, ms: 0 }, exams: summarise(byU[u.id] || []) })) }, 200, H);
      }
      if (P === '/admin/student') {
        const id = +url.searchParams.get('id');
        const u = await env.DB.prepare('SELECT id,name,email,pic,grp,last,created FROM users WHERE id=?').bind(id).first();
        if (!u) return J({ error: 'not found' }, 404, H);
        const states = (await env.DB.prepare('SELECT exam,data,updated FROM state WHERE uid=?').bind(id).all()).results;
        const events = (await env.DB.prepare('SELECT exam,gid,item,kind,ok,tries,hint,kit,lvl,kc,ms,t FROM events WHERE uid=? ORDER BY t DESC LIMIT 400').bind(id).all()).results;
        return J({ user: u, exams: summarise(states), events }, 200, H);
      }
      if (P === '/admin/report') return J(await buildReport(env, +url.searchParams.get('id')) || { error: 'not found' }, 200, H);
      if (P === '/admin/group' && req.method === 'POST') {
        const { ids, grp } = await req.json(); const g = String(grp || 'Unassigned').slice(0, 40);
        await env.DB.prepare('INSERT OR IGNORE INTO groups(name,created) VALUES(?,?)').bind(g, Date.now()).run();
        await env.DB.batch((ids || []).map(i => env.DB.prepare('UPDATE users SET grp=? WHERE id=?').bind(g, +i)));
        return J({ ok: true }, 200, H);
      }
      if (P === '/admin/remove' && req.method === 'POST') {
        const { id } = await req.json();
        await env.DB.batch(['DELETE FROM events WHERE uid=?', 'DELETE FROM state WHERE uid=?', 'DELETE FROM sessions WHERE uid=?', "DELETE FROM users WHERE id=? AND role='student'"].map(q => env.DB.prepare(q).bind(+id)));
        return J({ ok: true }, 200, H);
      }
      return J({ error: 'not found' }, 404, H);
    } catch (e) {
      return J({ error: String(e.message || e) }, 400, H);
    }
  },
};
