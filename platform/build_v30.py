"""v30 quick wins: About, Terms, footer links, home order + plain names, SEO (canonical, og, JSON-LD, hreflang), /me/ skeleton."""
import json, os, re
SRC, OUT = 'src', 'out'
D = 'https://sawabacademy.com'
EMAIL = 'diabmalek@gmail.com'  # already published on the live privacy page
files = {}
def rd(p): return open(os.path.join(SRC, p), encoding='utf-8').read()
def put(p, s): files['/' + p] = s
def once(s, a, b, why):
    n = s.count(a)
    assert n == 1, f'{why}: anchor x{n}'
    return s.replace(a, b)

priv = rd('privacy/index.html')
HEAD_END = priv.index('<body>')
STYLE = priv[priv.index('<style>'):priv.index('</style>') + 8]
TAIL = priv[priv.index('<!--sawab-sw-->'):]
FOOT = ('<p style="margin-top:36px"><small><a href="/about/">About</a> · <a href="/privacy/">Privacy</a> · '
        '<a href="/terms/">Terms</a> · <a href="mailto:%s">Contact</a></small></p>' % EMAIL)

def page(path, title, desc, body):
    h = priv[:HEAD_END]
    h = h.replace('<title>Privacy policy · Sawab</title>', f'<title>{title} · Sawab</title>')
    h = h.replace('content="Privacy policy · Sawab"', f'content="{title} · Sawab"')
    h = re.sub(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{desc}">', h)
    h = re.sub(r'<meta property="og:description" content="[^"]*">', f'<meta property="og:description" content="{desc}">', h)
    h = h.replace('https://sawabmath.pages.dev/privacy/', f'{D}/{path}')
    return h + '<body><div class="w">\n<a href="/">← Sawab</a>' + body + FOOT + '</div>' + TAIL

ABOUT = f'''<h1>About Sawab</h1><small>صواب · Practice · Master · Shine</small>
<p>Sawab is a free mathematics practice platform for students in Saudi Arabia preparing for the Digital SAT, Tahsili (SAAT), Qudurat (GAT) and AP Precalculus. Each exam has a mock exam, guided practice, a formula and rules sheet, and memory cards. Every wrong option is explained as a named trap, so students learn why an answer is tempting, not only which one is right.</p>
<h2>Who makes it</h2><p>Sawab is written and run by <b>Mr Malek Thiab</b>, a high-school mathematics teacher in Jeddah, Saudi Arabia, who teaches SAT, Qudurat, Tahsili and precalculus classes. He built it for his own students and keeps it free for everyone.</p>
<h2>Where the questions come from</h2><p>The questions are original practice questions written in the style of each exam. Many are modelled on the ideas that appear in real exams, with new numbers and wording. Each question is checked by Mr Malek Thiab: the answer, a worked solution and the trap behind each wrong option. If you find a mistake, use the <b>Report a problem</b> button on any page, or email <a href="mailto:{EMAIL}">{EMAIL}</a>.</p>
<h2>The five studios</h2><p><b>SAT Aceit</b> — Digital SAT Math.<br><b>SAAT Lab</b> — Tahsili (SAAT) Math.<br><b>GAT Atelier</b> — GAT (Qudurat) Quantitative, in English.<br><b>القدرات الكمي</b> — GAT (Qudurat) Quantitative, in Arabic. GAT Atelier and القدرات الكمي prepare for the same exam; choose the language you will sit it in.<br><b>AP Precalc Studio</b> — AP Precalculus, Units 1 to 3.</p>
<h2>Scores and readiness</h2><p>Mock scores, score bands and readiness percentages are practice estimates from your own answers. They are not official scores and become more reliable the more you practise.</p>
<h2>Not affiliated</h2><p>Sawab is independent. SAT and AP are trademarks of College Board. Qudurat (GAT) and Tahsili (SAAT) are exams of the Education and Training Evaluation Commission (ETEC). None of these organisations is involved with or endorses Sawab.</p>
<h2>Contact</h2><p><a href="mailto:{EMAIL}">{EMAIL}</a></p>'''

TERMS = f'''<h1>Terms of use</h1><small>Last updated: 30 November 2026</small>
<p>By using Sawab (sawabacademy.com) you agree to these terms. If you do not agree, please do not use the site.</p>
<h2>The service</h2><p>Sawab is a free practice platform for personal study and classroom use. Features may change, and the site may be unavailable at times.</p>
<h2>Accounts</h2><p>You may use most of Sawab without an account. If you sign in with Google, keep your account to yourself and use your own name. Some sections are opened by your teacher; access depends on the group your teacher places you in.</p>
<h2>Fair use</h2><p>Do not copy the question banks in bulk, resell them, try to break or overload the site, or get into another person's account. Teachers may use Sawab with their own classes.</p>
<h2>Content</h2><p>The questions, solutions, explanations and design are the work of Mr Malek Thiab. You may print or share single questions for study with credit to Sawab. Republishing larger parts needs written permission.</p>
<h2>No official scores</h2><p>Scores, bands and readiness figures are practice estimates. They do not predict or guarantee any official result. SAT and AP are trademarks of College Board; Qudurat and Tahsili belong to ETEC. Sawab is not affiliated with them.</p>
<h2>No warranty</h2><p>Every question is checked, but mistakes can happen. Sawab is provided as it is, without any warranty. Please report errors with the <b>Report a problem</b> button.</p>
<h2>Privacy</h2><p>How your data is handled is explained in the <a href="/privacy/">Privacy policy</a>.</p>
<h2>Changes</h2><p>These terms may be updated. The date at the top shows the latest version.</p>
<h2>Contact</h2><p><a href="mailto:{EMAIL}">{EMAIL}</a></p>'''

put('about/index.html', page('about/', 'About', 'Who makes Sawab, where the questions come from, and how scores are estimated.', ABOUT))
put('terms/index.html', page('terms/', 'Terms of use', 'Terms of use for Sawab, the free practice platform for SAT, SAAT, GAT and AP Precalculus.', TERMS))

# privacy: canonical domain + footer links
p2 = priv.replace('https://sawabmath.pages.dev/privacy/', f'{D}/privacy/').replace('Sawab (sawabmath.pages.dev)', 'Sawab (sawabacademy.com)')
p2 = p2.replace('https://sawabmath.pages.dev/assets/og.jpg', f'{D}/assets/og.jpg')
p2 = once(p2, '<h2>Contact</h2>', '<h2>Contact</h2>', 'priv contact')
p2 = p2.replace('</p></div><!--sawab-sw-->', '</p>' + FOOT + '</div><!--sawab-sw-->')
p2 = p2.replace('<!--/sawab-head-->', f'<link rel="canonical" href="{D}/privacy/"><!--/sawab-head-->') if 'rel="canonical"' not in p2 else p2
put('privacy/index.html', p2)

# home
h = rd('index.html')
mc0 = h.index('<section class="mc" id="mc" hidden></section>')
mc1 = h.index('</script>', mc0) + 9
mc = h[mc0:mc1]
h = h[:mc0] + h[mc1:]
w1 = h.index('</div></div><footer>')
h = h[:w1] + '</div>' + mc + h[w1 + 6:] if False else h  # placeholder, real insert below
wins_end = h.index('</div></div><footer>')  # end of .wins then end of .wrap
h = h[:wins_end] + '</div>\n' + mc + '\n</div><footer>' + h[wins_end + len('</div></div><footer>'):]
h = once(h, '.mc{margin:-8px 0 40px}', '.mc{margin:44px 0 10px}', 'mc margin')
h = once(h, 'Pick the test you are preparing for, then choose a mock exam or guided practice.</p>',
         'Pick the test you are preparing for, then choose a mock exam or guided practice.</p>'
         '<p class="lede same" style="font-size:.95rem;margin-top:-6px">GAT Atelier (English) and the Arabic Qudurat studio prepare for the same exam: Qudurat Quantitative. Choose the language you will sit it in.</p>', 'same exam line')
tags = [('<span class="tag">Digital SAT · Math</span>', '<span class="tag">Digital SAT Math</span>'),
        ('<span class="tag">Tahsili · Math</span>', '<span class="tag">Tahsili (SAAT) Math</span>'),
        ('<span class="tag">Qudurat · Quantitative</span>', '<span class="tag">GAT Quantitative · English</span>'),
        ('<span class="tag">قياس · القدرات العامة</span>', '<span class="tag">القدرات الكمي · عربي</span>'),
        ('<span class="tag">College Board · Precalculus</span>', '<span class="tag">AP Precalculus</span>')]
for a, b in tags: h = once(h, a, b, 'tag ' + a)
h = once(h, '<footer>Sawab · Original practice questions</footer>',
         f'<style>footer a{{color:inherit;text-decoration:underline;text-underline-offset:3px}}</style><footer>Sawab · Original practice questions written and checked by Mr Malek Thiab · <a href="/about/">About</a> · <a href="/privacy/">Privacy</a> · <a href="/terms/">Terms</a> · <a href="mailto:{EMAIL}">Contact</a></footer>', 'footer')
h = h.replace('https://sawabmath.pages.dev/', f'{D}/')
LD = {"@context": "https://schema.org", "@graph": [
    {"@type": "WebSite", "@id": D + "/#site", "url": D + "/", "name": "Sawab", "alternateName": "صواب", "inLanguage": ["en", "ar"]},
    {"@type": "EducationalOrganization", "@id": D + "/#org", "name": "Sawab", "url": D + "/", "logo": D + "/assets/sawab-icon.svg",
     "founder": {"@type": "Person", "name": "Malek Thiab", "jobTitle": "Mathematics teacher"}, "email": EMAIL, "areaServed": "SA"}]}
extra = f'<link rel="canonical" href="{D}/"><script type="application/ld+json">{json.dumps(LD, ensure_ascii=False)}</script>'
if 'rel="canonical"' in h: extra = extra.split('>', 1)[1]
h = once(h, '</head>', extra + '</head>', 'home head')
put('index.html', h)

# exams pages: hreflang between the English GAT page and the Arabic Qudurat page; og image on the canonical domain
for e in ['sat', 'saat', 'gat', 'qudurat', 'ap']:
    s = rd(f'exams/{e}/index.html').replace('https://sawabmath.pages.dev/', f'{D}/')
    if e in ('gat', 'qudurat') and 'hreflang' not in s:
        alt = (f'<link rel="alternate" hreflang="en" href="{D}/exams/gat/"><link rel="alternate" hreflang="ar" href="{D}/exams/qudurat/">'
               f'<link rel="alternate" hreflang="x-default" href="{D}/exams/gat/">')
        s = once(s, '</head>', alt + '</head>', 'hreflang ' + e)
    put(f'exams/{e}/index.html', s)
s = rd('exams/index.html').replace('https://sawabmath.pages.dev/', f'{D}/'); put('exams/index.html', s)

# sitemap
sm = open('/home/claude/v25/site/sitemap.xml').read()
for u in ['about/', 'terms/']:
    if u not in sm: sm = sm.replace('</urlset>', f'<url><loc>{D}/{u}</loc></url></urlset>')
put('sitemap.xml', sm)

# /me/: skeleton while loading, timeout, retry
m = rd('me/index.html')
m = once(m, '.gate{background:#fff;', '.sk{height:96px;border-radius:16px;background:linear-gradient(90deg,#e9edf5 25%,#f6f8fc 50%,#e9edf5 75%);background-size:200% 100%;animation:sk 1.2s infinite}@keyframes sk{to{background-position:-200% 0}}.sk.t{height:34px;width:40%;margin:22px 0 14px}\n.gate{background:#fff;', 'skeleton css')
m = once(m, "const wait=()=>new Promise(r=>{const t=setInterval(()=>{if(window.SawabPlus&&window.SawabAcct){clearInterval(t);r()}},100)});await wait();",
         "const wait=()=>new Promise((r,j)=>{const t0=Date.now(),t=setInterval(()=>{if(window.SawabPlus&&window.SawabAcct){clearInterval(t);r()}else if(Date.now()-t0>15000){clearInterval(t);j(new Error('timeout'))}},100)});\n"
         "const FAIL=msg=>'<div class=\"gate\"><h1>My progress</h1><p class=\"lede\">'+msg+'</p><button class=\"btn\" onclick=\"location.reload()\">Try again</button></div>';\n"
         "try{await wait()}catch(e){document.querySelector('#main').innerHTML=FAIL('The page could not finish loading. Check your connection and try again.');return}", 'wait timeout')
m = once(m, "main.innerHTML='<p class=\"lede\" style=\"margin-top:22px\">Loading…</p>';",
         "main.innerHTML='<div class=\"sk t\"></div><div class=\"grid\"><div class=\"sk\"></div><div class=\"sk\"></div><div class=\"sk\"></div><div class=\"sk\"></div></div><div class=\"sk\" style=\"margin-top:22px;height:160px\"></div>';", 'skeleton')
m = once(m, "catch(e){main.innerHTML='<div class=\"gate\">Could not load your progress: '+E(e.message)+'</div>';return}",
         "catch(e){main.innerHTML=FAIL('Could not load your progress ('+E(e.message)+'). Your answers are safe; try again in a moment.');return}", 'error')
put('me/index.html', m)

# sawab-plus.js: Arabic for the new home strings, footer links translated, cache bump
sp = rd('assets/sawab-plus.js')
sp = once(sp, "'Choose your': 'اختر',", "'Choose your': 'اختر', "
  "'Digital SAT Math': 'رياضيات SAT الرقمي', 'Tahsili (SAAT) Math': 'رياضيات التحصيلي', 'GAT Quantitative · English': 'القدرات الكمي · بالإنجليزية', 'AP Precalculus': 'AP ما قبل التفاضل', "
  "'GAT Atelier (English) and the Arabic Qudurat studio prepare for the same exam: Qudurat Quantitative. Choose the language you will sit it in.': 'استوديو GAT Atelier (بالإنجليزية) واستوديو القدرات الكمي (بالعربية) يُعدّان للاختبار نفسه: القدرات العامة، القسم الكمي. اختر اللغة التي ستختبر بها.', "
  "'Sawab · Original practice questions written and checked by Mr Malek Thiab ·': 'صواب · أسئلة تدريب أصلية كتبها وراجعها الأستاذ مالك ذياب ·', 'About': 'من نحن', 'Privacy': 'الخصوصية', 'Terms': 'الشروط', 'Contact': 'تواصل', ", 'HOME_AR new')
sp = once(sp, "if (footer && footer.firstChild) nodes.push(footer.firstChild);", "if (footer) { const F = document.createTreeWalker(footer, NodeFilter.SHOW_TEXT); while (F.nextNode()) nodes.push(F.currentNode) }", 'footer nodes')
sp = once(sp, 'The band appears after 20 answers,', 'The band appears after 30 practice answers (or one full mock and 15 practice answers),', 'rn en')
sp = once(sp, 'يظهر النطاق بعد ٢٠ إجابة،', 'يظهر النطاق بعد ٣٠ إجابة تدريبية (أو اختبار محاكٍ كامل و١٥ إجابة تدريبية)،', 'rn ar')
put('assets/sawab-plus.js', sp)
# sawab-ready.js: no band from thin data (30 practice answers, or 1 mock + 15, or 2 mocks); account wording
r = rd('assets/sawab-ready.js')
r = once(r, "  if (nTot >= 20) {\n    const wM", "  const need = mk.length >= 2 ? 0 : Math.max(0, (mk.length ? 15 : 30) - nP);\n  if (!need) {\n    const wM", 'band gate')
r = once(r, "if (nTot < 20) action = { k: 'thin', n: 20 - nTot, href: L.guided };", "if (need) action = { k: 'thin', n: need, href: L.guided };", 'thin action')
r = once(r, "nM: mk.length, nMraw, nTot, band,", "nM: mk.length, nMraw, nTot, need, band,", 'need out')
r = once(r, "t.unlock(20 - R.nTot)", "t.unlock(R.need)", 'unlock n')
r = once(r, "sub: 'From your practice on this device'", "sub: 'From your practice on Sawab'", 'sub en')
r = once(r, "`An estimate from your practice on Sawab on this device. It is not", "`An estimate from your practice on Sawab. It is not", 'est en')
r = once(r, "unlock: n => `Answer ${n} more question${n === 1 ? '' : 's'} to unlock your score band.`", "unlock: n => `Too early to estimate. Answer ${n} more practice question${n === 1 ? '' : 's'} to unlock your score band.`", 'unlock en')
r = once(r, "Everything stays on this device.'", "Sign in and it follows you to any device.'", 'empty en')
r = once(r, "sub: 'من تدريبك على هذا الجهاز'", "sub: 'من تدريبك في صواب'", 'sub ar')
r = once(r, "'تقدير مبني على تدريبك في صواب على هذا الجهاز، وليس", "'تقدير مبني على تدريبك في صواب، وليس", 'est ar')
r = once(r, "unlock: n => `أجب عن", "unlock: n => `ما زال الوقت مبكرًا للتقدير. أجب عن", 'unlock ar')
r = once(r, "تبقى بياناتك على هذا الجهاز.'", "سجّل الدخول ليرافقك تقدّمك على أي جهاز.'", 'empty ar')
put('assets/sawab-ready.js', r)

ac = rd('assets/sawab-account.js')
ac = once(ac, 'sawab-plus.js?v=29', 'sawab-plus.js?v=30', 'plus js'); ac = once(ac, 'sawab-plus.css?v=29', 'sawab-plus.css?v=30', 'plus css')
put('assets/sawab-account.js', ac)
put('sw.js', once(rd('sw.js'), "const V='sawab-v29'", "const V='sawab-v30'", 'sw'))
os.makedirs(OUT, exist_ok=True)
json.dump(files, open(OUT + '/delta6.json', 'w', encoding='utf-8'), ensure_ascii=False)
for k, v in files.items():
    p = OUT + '/site' + k; os.makedirs(os.path.dirname(p), exist_ok=True); open(p, 'w', encoding='utf-8').write(v)
print(len(files), sorted(files))
