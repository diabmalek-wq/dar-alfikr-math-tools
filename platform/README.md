# Sawab platform files (snapshot, 30 Nov 2026)

Sawab (sawabacademy.com) is a static site on Cloudflare Pages with a gate worker, plus an API Worker on D1. The full site output (about 95 pages, several of 2-3 MB with embedded banks) is not stored here; this folder holds the tooling and sources that are small enough to keep in git.

| File | What it is |
|---|---|
| gate_worker.js, gate_routes.json | Pages "advanced mode" gate: serves /sat, /saat, /gat, /qudurat and /ap only with a valid signed pass cookie. Contains only the public key. Must be included in every deployment or the gate is lost. |
| sawab-api-worker.js | API Worker snapshot (sign-in, progress sync, groups, access passes). May be older than the version deployed in the dashboard; check the dashboard before reusing. |
| sb_deploy.js | Runs in the Cloudflare dashboard tab: uploads files and creates a Pages deployment through the dashboard's own session. |
| sb_apply2.js to sb_apply6.js | Patch scripts applied to a crawled copy of the live site (one per release: v25 to v30). |
| build_v30.py | v30 builder (About, Terms, privacy, home restructure, SEO). |
| build_v31_intro.py, intro2.js, favicon.svg | Animated intro v2 builder and source. intro2.js has a `__LOGO__` placeholder filled from the wordmark SVG paths. |

## Deploy rules (learned the hard way)
1. A Pages deployment must contain the whole site, not only the changed files. Crawl the live site first, apply the changes, then send every file plus the gate files. Deploying only changed files makes every other page return 404 until you roll back.
2. Always include the gate worker and routes file.
3. Bump the service worker cache version (sw.js) with each release.
4. After deploying, check that a request without a cookie still redirects away from a section page, and that every page returns 200.
5. If a deployment goes wrong, roll back to the previous good deployment in the Pages dashboard first, then redeploy.
