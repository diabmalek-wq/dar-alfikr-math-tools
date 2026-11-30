// Minimal BLAKE3 (hash mode, 32-byte output) for Uint8Array input.
const IV=new Uint32Array([0x6A09E667,0xBB67AE85,0x3C6EF372,0xA54FF53A,0x510E527F,0x9B05688C,0x1F83D9AB,0x5BE0CD19]);
const MP=[2,6,3,10,7,0,4,13,1,11,12,5,9,14,15,8];const CS=1,CE=2,PARENT=4,ROOT=8;
function g(s,a,b,c,d,x,y){s[a]=(s[a]+s[b]+x)|0;s[d]=((s[d]^s[a])>>>16)|((s[d]^s[a])<<16);s[c]=(s[c]+s[d])|0;s[b]=((s[b]^s[c])>>>12)|((s[b]^s[c])<<20);s[a]=(s[a]+s[b]+y)|0;s[d]=((s[d]^s[a])>>>8)|((s[d]^s[a])<<24);s[c]=(s[c]+s[d])|0;s[b]=((s[b]^s[c])>>>7)|((s[b]^s[c])<<25)}
function compress(cv,m,ctr,len,flags){const s=new Uint32Array(16);s.set(cv,0);s.set(IV.subarray(0,4),8);s[12]=ctr%4294967296;s[13]=Math.floor(ctr/4294967296);s[14]=len;s[15]=flags;let w=Uint32Array.from(m);
for(let r=0;r<7;r++){g(s,0,4,8,12,w[0],w[1]);g(s,1,5,9,13,w[2],w[3]);g(s,2,6,10,14,w[4],w[5]);g(s,3,7,11,15,w[6],w[7]);g(s,0,5,10,15,w[8],w[9]);g(s,1,6,11,12,w[10],w[11]);g(s,2,7,8,13,w[12],w[13]);g(s,3,4,9,14,w[14],w[15]);if(r<6){const n=new Uint32Array(16);for(let i=0;i<16;i++)n[i]=w[MP[i]];w=n}}
for(let i=0;i<8;i++){s[i]^=s[i+8];s[i+8]^=cv[i]}return s}
function words(b,off,len){const m=new Uint32Array(16);for(let i=0;i<len;i++)m[i>>2]|=b[off+i]<<((i&3)*8);return m}
function chunkCV(b,off,len,ctr,root){let cv=IV.slice();const nb=Math.max(1,Math.ceil(len/64));for(let i=0;i<nb;i++){const bl=Math.min(64,len-i*64);let f=(i===0?CS:0)|(i===nb-1?CE:0);if(root&&i===nb-1)f|=ROOT;const o=compress(cv,words(b,off+i*64,Math.max(0,bl)),ctr,Math.max(0,bl),f);cv=o.slice(0,8);if(root&&i===nb-1)return o}return cv}
function blake3hex(b){const n=Math.max(1,Math.ceil(b.length/1024));let out;
if(n===1)out=chunkCV(b,0,b.length,0,true);else{const stack=[];const P=(l,r,f)=>compress(IV,Uint32Array.from([...l,...r]),0,64,PARENT|f);
for(let c=0;c<n-1;c++){let cv=chunkCV(b,c*1024,1024,c,false);let t=c+1;while((t&1)===0){cv=P(stack.pop(),cv,0).slice(0,8);t>>=1}stack.push(cv)}
let cv=chunkCV(b,(n-1)*1024,b.length-(n-1)*1024,n-1,false);
while(stack.length>1)cv=P(stack.pop(),cv,0).slice(0,8);
out=P(stack.pop(),cv,ROOT)}
return [...new Uint8Array(out.buffer).slice(0,32)].map(x=>x.toString(16).padStart(2,'0')).join('')}
if(typeof module!=='undefined')module.exports={blake3hex};
/* Pages direct upload from the dashboard tab (session cookie). window.__files = {path: Uint8Array}. */
window.SBD = async (branch) => {
  const A = 'bec191e304ffb487fe9a85f9b5d54f95', P = `/api/v4/accounts/${A}/pages/projects/sawabmath`;
  const log = []; const J = async (u, o = {}) => { const r = await fetch(u, { credentials: 'include', ...o }); const t = await r.text(); let j; try { j = JSON.parse(t) } catch (e) { j = { raw: t.slice(0, 300), status: r.status } } return j };
  const jwt = (await J(P + '/upload-token')).result.jwt; log.push('jwt ok');
  const CT = { html: 'text/html', js: 'application/javascript', css: 'text/css', json: 'application/json', svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', woff2: 'font/woff2', woff: 'font/woff', ttf: 'font/ttf', ico: 'image/x-icon', webmanifest: 'application/manifest+json', xml: 'application/xml', txt: 'text/plain', mp3: 'audio/mpeg', gif: 'image/gif' };
  const b64 = u8 => { let s = ''; for (let i = 0; i < u8.length; i += 32768) s += String.fromCharCode.apply(null, u8.subarray(i, i + 32768)); return btoa(s) };
  const special = ['/_worker.js', '/_routes.json', '/_headers', '/_redirects'];
  const assets = [];
  for (const [p, u8] of Object.entries(window.__files)) {
    if (special.includes(p)) continue;
    const ext = (p.split('/').pop().includes('.') ? p.split('.').pop() : '');
    const v = b64(u8); const hash = blake3hex(new TextEncoder().encode(v + ext)).slice(0, 32);
    assets.push({ p, hash, v, ct: CT[ext] || 'application/octet-stream' });
  }
  const H = { 'content-type': 'application/json', Authorization: 'Bearer ' + jwt };
  const api = (path, body) => fetch('/api/v4' + path, { method: 'POST', credentials: 'include', headers: H, body: JSON.stringify(body) }).then(r => r.json());
  const miss = await api('/pages/assets/check-missing', { hashes: assets.map(a => a.hash) });
  if (!miss.success) return { log, err: 'check-missing', miss };
  const need = new Set(miss.result); log.push('missing ' + need.size + ' of ' + assets.length);
  let batch = [], size = 0;
  const flush = async () => { if (!batch.length) return; const r = await api('/pages/assets/upload', batch.map(a => ({ key: a.hash, value: a.v, metadata: { contentType: a.ct }, base64: true }))); if (!r.success) throw new Error('upload ' + JSON.stringify(r.errors)); batch = []; size = 0 };
  for (const a of assets) if (need.has(a.hash)) { batch.push(a); size += a.v.length; if (size > 20e6 || batch.length >= 500) await flush() }
  await flush(); log.push('uploaded');
  const up = await api('/pages/assets/upsert-hashes', { hashes: assets.map(a => a.hash) }); log.push('upsert ' + up.success);
  const manifest = {}; for (const a of assets) manifest[a.p] = a.hash;
  const fd = new FormData(); fd.append('manifest', JSON.stringify(manifest)); if (branch) fd.append('branch', branch);
  if (window.__files['/_worker.js']) { const wb = new FormData(); wb.append('metadata', JSON.stringify({ main_module: '_worker.js' })); wb.append('_worker.js', new File([window.__files['/_worker.js']], '_worker.js', { type: 'application/javascript+module' })); const resp = new Response(wb); const bundle = new File([await resp.arrayBuffer()], '_worker.bundle', { type: resp.headers.get('content-type') }); fd.append('_worker.bundle', bundle); } if (window.__files['/_routes.json']) fd.append('_routes.json', new Blob([window.__files['/_routes.json']], { type: 'application/json' }), '_routes.json');
  const dep = await J(P + '/deployments', { method: 'POST', body: fd });
  return { log, ok: dep.success, errors: dep.errors, url: dep.result && dep.result.url, id: dep.result && dep.result.id, env: dep.result && dep.result.environment, aliases: dep.result && dep.result.aliases };
};
