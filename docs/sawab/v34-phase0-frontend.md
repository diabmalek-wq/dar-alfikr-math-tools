# Sawab v34 — Phase 0 front-end batch (30 Nov 2026)
Sw cache sawab-v34. Gate verified (no-cookie request redirects).

| ID | Change |
|---|---|
| C1 | English GAT mock/sprint uses the Arabic layout per 40: ARI 12, ALG 6, GEO 6, DAT 4, CMP 8, LOG 4. Comparison items form their own strand; drills, result bars and counts use the same key. GAT wording "ETEC blueprint" changed to "Qiyas official layout". |
| C3 | SAT mock: length buttons compute minutes from the same formula as the summary (44 / 70). Title and footer "Question Bank" changed to "Mock Exam". |
| C2 | sawab-plus.js: runtime text patch driven by sign-in state ("saved to your account" or "saved on this device only (sign in to keep it)"). English only. |
| C5 | On /mock/ pages the Report-a-problem button becomes a small edge tab. |
| G1 (text) | Privacy page: students under 18, retention, rights and Saudi PDPL, responsible person. |

## Lesson learned
A Pages deployment must contain the whole site. Deploying only the changed files made other pages return 404 until the previous deployment was rolled back and the full file set was redeployed. Always crawl the live site and send every file plus the gate files.

## Not done
Security headers (the deploy script must send a `_headers` file), self-service data deletion and join codes (API Worker change), role email (DNS and one verification click by the owner), question-count wording, Arabic save strings.
