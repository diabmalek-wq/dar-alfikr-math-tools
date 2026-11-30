# Sawab v31-v33 — animated intro and open sign-in (30 Nov 2026)

## Open sign-in
- Google-only sign-in; any Google account can sign in (allowed-domains list empty). New sign-ins stay in "Unassigned" and open no section until the teacher moves them into a group.

## Intro v2 (home page, inline script)
- Act 1 (0-6 s): about 64 wrong answers scatter around a learning curve, converge, the curve draws and a gold check lands. Captions: Miss it / Learn why / Get it right (with Arabic).
- Act 2 (6-11 s): 270 particles sampled from the real wordmark paths assemble the SAWAB wordmark; outline draws, fill fades in, check strikes, star pops, light sweep, motes.
- Plays once per browser session; replay with `/?intro=1`; skipped when the URL has `?need=`; reduced-motion shows the finished wordmark. Test hook `?intro=1&introT=<seconds>`.
- Performance fix (v33): glow sprites instead of shadowBlur, cached geometry, attribute-write cache, DPR cap. Headless benchmark: flying phase 1100 ms per frame down to 23 ms.
