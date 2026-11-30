import json,os,re
s=open('out/site/index.html',encoding='utf-8').read()
import json as _j
js=open('intro2.js',encoding='utf-8').read().replace('__LOGO__',_j.dumps(_j.load(open('logo_paths.json'))))
assert '<!--sawab-sw-->' in s and 'sw-intro' not in s
s=s.replace('<!--sawab-sw-->','<script>'+js+'</script><!--sawab-sw-->',1)
sw=open('out/site/sw.js').read(); assert "sawab-v30" in sw; sw=sw.replace('sawab-v30','sawab-v31')
os.makedirs('out31/site',exist_ok=True)
open('out31/site/index.html','w',encoding='utf-8').write(s); open('out31/site/sw.js','w').write(sw)
g=json.load(open('/mnt/user-data/outputs/delta5.json'))
d={'/index.html':s,'/sw.js':sw,'/_worker.js':g['/_worker.js'],'/_routes.json':g['/_routes.json']}
json.dump(d,open('/mnt/user-data/outputs/delta7.json','w'),ensure_ascii=False); print('ok',len(s))
