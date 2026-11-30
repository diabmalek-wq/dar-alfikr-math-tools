# Sawab v24 — section access control (29 Nov 2026)

Sections /sat, /saat, /gat, /qudurat, /ap are served only to signed-in users whose group has that section. Home, /teacher, /privacy, /report and /assets stay public.

- API Worker: table `kv` (signing key, allowed domains), `groups.secs` column. Sign-in and `GET /access` return a pass: ECDSA P-256 signed `{user, sections, expiry}` valid 2 h. `POST /admin/access` sets sections per group. `GET /pubkey` returns the public key baked into the site gate.
- Site: Pages advanced mode `_worker.js` + `_routes.json` (only section paths invoke it). No or invalid pass redirects to `/?need=<section>&why=signin|locked|expired`.
- Client: pass stored in a cookie and refreshed periodically; the service worker never caches section pages.
- Teacher dashboard card "Who can open what".
- If the signing key is ever reset, rebuild `_worker.js` with the new public key and redeploy.
