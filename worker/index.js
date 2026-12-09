// Sites Dispatch supplies these identity headers after its existing ChatGPT login.
// Never deploy this module behind a proxy that forwards caller-supplied identity headers.
const ASSETS = /* INJECT_ASSETS */ {};
// Retrieval corpus for Ask Study Lab, built from the study scripts. Never served as a file.
const CORPUS = /* INJECT_CORPUS */ {lessons:[],chunks:[],scope:{}};
const PUBLIC = new Set(['/access.js','/access.css','/auth-sdk.js']);
const enc = new TextEncoder();
export const escapeHTML = s => String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function identity(request) {
 const id=request.headers.get('oai-authenticated-user-id');
 if(!id||id.length>200)return null;
 let name=request.headers.get('oai-authenticated-user-full-name')||'';
 if(request.headers.get('oai-authenticated-user-full-name-encoding')==='percent-encoded-utf-8')try{name=decodeURIComponent(name);}catch{name='';}
 return {id,name:name.slice(0,200),email:(request.headers.get('oai-authenticated-user-email')||'').slice(0,320)};
}
const headers = type => ({'Content-Type':type,'Cache-Control':'private, no-store, max-age=0','CDN-Cache-Control':'no-store','Vary':'Cookie','X-Content-Type-Options':'nosniff','Referrer-Policy':'same-origin','Content-Security-Policy':"frame-ancestors 'self' https://chatgpt.com https://*.chatgpt.com"});
function json(value,status=200){return new Response(JSON.stringify(value),{status,headers:headers('application/json; charset=utf-8')});}
function text(value,status=200,type='text/plain; charset=utf-8'){return new Response(value,{status,headers:headers(type)});}
function bytes(asset){return Uint8Array.from(atob(asset.body),c=>c.charCodeAt(0));}
function assetText(asset){return new TextDecoder().decode(bytes(asset));}
function shell(admin=false){return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#122b36"><title>${admin?'Access management':'Private study lab'} · Psych 202</title><link rel="stylesheet" href="/access.css"></head><body><header><a class="brand" href="/">P <span>STUDY LAB<small>PSYCH 202</small></span></a><a href="/signout-with-chatgpt?return_to=%2F">Sign out of ChatGPT</a></header><main id="accessRoot" data-admin="${admin}"><p class="eyebrow">PRIVATE STUDY SPACE</p><h1>${admin?'Access management':'Welcome to Study Lab'}</h1><p role="status">Checking your access…</p></main><script src="/auth-sdk.js"></script><script src="/access.js"></script></body></html>`;}
function login(){return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sign in · Study Lab</title><link rel="stylesheet" href="/access.css"></head><body><main><p class="eyebrow">PSYCH 202 · PRIVATE STUDY LAB</p><h1>A place to study.</h1><p>Sign in with ChatGPT to continue. New visitors can request access after signing in.</p><a class="btn" target="_top" href="/signin-with-chatgpt?return_to=%2F">Sign in with ChatGPT</a></main></body></html>`;}
export async function signedGateway(env,actor,operation,data={},fetcher=fetch){
 if(!env.ACCESS_GATEWAY_SECRET||!env.SUPABASE_URL||!env.SUPABASE_PUBLISHABLE_KEY)throw Error('Access configuration unavailable');
 const body=JSON.stringify({actor,operation,data,timestamp:Math.floor(Date.now()/1000),nonce:crypto.randomUUID()});
 const key=await crypto.subtle.importKey('raw',enc.encode(env.ACCESS_GATEWAY_SECRET),{name:'HMAC',hash:'SHA-256'},false,['sign']);
 const sig=await crypto.subtle.sign('HMAC',key,enc.encode(body));
 const signature=Array.from(new Uint8Array(sig),b=>b.toString(16).padStart(2,'0')).join('');
 const r=await fetcher(env.SUPABASE_URL+'/rest/v1/rpc/site_access_gateway',{method:'POST',headers:{apikey:env.SUPABASE_PUBLISHABLE_KEY,'Content-Type':'application/json'},body:JSON.stringify({body,signature}),signal:AbortSignal.timeout(10000)});
 if(!r.ok){let code='';try{code=(await r.json()).code;}catch{}const e=Error(code==='42501'?(operation.startsWith('progress_')?'Study access required':'Administrator access required'):code==='23505'?(operation.startsWith('progress_')?'ChatGPT account changed. Reload to continue.':'This progress account is already linked. Use its original ChatGPT account.'):code==='40001'?'Status changed. Refresh and try again.':'Could not verify access. Please retry.');e.status=code==='42501'?403:code==='22023'?400:code==='23505'||code==='40001'?409:503;throw e;}
 return r.json();
}

// ---- Ask Study Lab ----
// Model calls must use the visitor's own ChatGPT plan. OpenAI documents that path only for local and
// open-source apps; a remotely hosted site needs OpenAI's approval first. Until then no model is called.
// There is deliberately no API key, shared account or other paid fallback.
export const PLAN = Object.freeze({state:'unavailable',message:'Answers from your own ChatGPT plan aren’t available on this site yet. OpenAI has to approve hosted sites first. Here are the passages from your study notes that match.'});
export const EXAMS = ['exam1','exam2','exam3','final'];
const STOP = new Set('a an and are as at be been but by can could did do does for from had has have how i if in into is it its me my of on or our should so than that the their them then there these they this those to was we were what when where which who whom why will with would you your about also any just more most not only other over same some such very vs versus explain describe define tell mean means meaning difference between example examples give lesson lessons exam question please help understand'.split(' '));
export function terms(text){
 return (String(text).toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g,'').match(/[a-z0-9]+/g)||[])
  .filter(w=>w.length>1&&!STOP.has(w)).map(w=>w.length>4?w.replace(/(ies)$/,'y').replace(/(ing|ed|es|s)$/,''):w);
}
const indexCache = new WeakMap();
function indexFor(corpus,examId){
 let byExam=indexCache.get(corpus);if(!byExam){byExam=new Map();indexCache.set(corpus,byExam);}
 if(byExam.has(examId))return byExam.get(examId);
 const docs=corpus.chunks.filter(c=>c.examId===examId).map(c=>{const t=terms(c.text+' '+(corpus.lessons.find(l=>l.examId===examId&&l.id===c.lessonId)?.title||''));const tf=new Map();for(const w of t)tf.set(w,(tf.get(w)||0)+1);return {chunk:c,tf,len:t.length};});
 const df=new Map();for(const d of docs)for(const w of d.tf.keys())df.set(w,(df.get(w)||0)+1);
 const avg=docs.reduce((a,d)=>a+d.len,0)/(docs.length||1),idx={docs,df,avg,n:docs.length};byExam.set(examId,idx);return idx;
}
// BM25 over the selected exam, favouring the lesson the student has open.
export function retrieve(corpus,{question,examId,lessonId=null,limit=6}){
 const idx=indexFor(corpus,examId),q=[...new Set(terms(question))],lessonOf=c=>corpus.lessons.find(l=>l.examId===c.examId&&l.id===c.lessonId);
 const scored=idx.docs.map(d=>{let s=0;for(const w of q){const f=d.tf.get(w);if(!f)continue;const idf=Math.log(1+(idx.n-idx.df.get(w)+.5)/(idx.df.get(w)+.5));s+=idf*f*2.2/(f+1.2*(.25+.75*d.len/idx.avg));}
  if(s>0&&lessonId&&d.chunk.lessonId===lessonId)s*=1.6;return {d,s};});
 let hits=scored.filter(x=>x.s>0).sort((a,b)=>b.s-a.s);
 // A question with no searchable words ("what does this mean?") is about the open lesson.
 if(!q.length&&lessonId)hits=idx.docs.filter(d=>d.chunk.lessonId===lessonId&&d.chunk.kind!=='terms').slice(0,3).map(d=>({d,s:1}));
 const picked=[],perLesson=new Map();
 for(const h of hits){const n=perLesson.get(h.d.chunk.lessonId)||0;if(n>=3)continue;perLesson.set(h.d.chunk.lessonId,n+1);picked.push(h);if(picked.length>=limit)break;}
 const found=new Set();for(const h of picked)for(const w of q)if(h.d.tf.has(w))found.add(w);
 const coverage=q.length?found.size/q.length:(picked.length?1:0);
 const covered=picked.length>0&&(!q.length||(q.length===1?picked[0].s>1.5:coverage>=.5));
 const passages=picked.map(h=>{const l=lessonOf(h.d.chunk);return {examId,lessonId:h.d.chunk.lessonId,title:l?.title||'',unit:l?.unit||'',kind:h.d.chunk.kind,text:h.d.chunk.text,current:h.d.chunk.lessonId===lessonId};});
 const citations=[];for(const p of passages)if(!citations.some(c=>c.lessonId===p.lessonId)){const l=lessonOf(p);citations.push({examId,lessonId:p.lessonId,title:p.title,unit:p.unit,view:l?.view||'learn'});}
 return {covered,coverage:Math.round(coverage*100)/100,passages:covered?passages:[],citations:covered?citations:[],scope:corpus.scope?.[examId]||''};
}
// The exact model input, for when OpenAI approves plan usage on this site: only the question and excerpts.
export function modelInput(question,result){
 const sources=result.passages.map((p,i)=>`[${i+1}] ${p.title} (${p.kind}${p.current?', open lesson':''})\n${p.text}`).join('\n\n');
 return {instructions:'You are Ask Study Lab, a study helper for one Psych 202 course. Answer only from the numbered course excerpts and scope guidance. Cite excerpts as [n]. If they do not answer the question, say the study materials do not cover it; do not use outside knowledge.',
  input:[{role:'user',content:`Instructor scope guidance:\n${result.scope||'(none)'}\n\nCourse excerpts:\n${sources||'(none)'}\n\nQuestion: ${question}`}],store:false,stream:true};
}
const recent = new Map();
export function rateLimited(id,now=Date.now(),max=30,windowMs=600000){
 const list=(recent.get(id)||[]).filter(t=>now-t<windowMs);if(list.length>=max){recent.set(id,list);return true;}
 list.push(now);recent.set(id,list);if(recent.size>5000)recent.delete(recent.keys().next().value);return false;
}
export async function askStudyLab(input,{actor,env,gateway,corpus}){
 if(!input||typeof input.question!=='string'||!input.question.trim()||input.question.length>600)return [{error:'Ask a question of up to 600 characters.'},400];
 if(!EXAMS.includes(input.examId))return [{error:'Choose an exam first.'},400];
 if(input.lessonId!=null&&(typeof input.lessonId!=='string'||input.lessonId.length>160))return [{error:'Invalid lesson.'},400];
 // Approved membership is required even while enforcement is off.
 const access=await gateway(env,actor,'status');
 if(access.state!=='approved')return [{error:'Study Lab approval is required to ask questions.'},403];
 if(rateLimited(actor.id))return [{error:'You’ve asked a lot of questions in the last few minutes. Try again shortly.'},429];
 const lessonId=corpus.lessons.some(l=>l.examId===input.examId&&l.id===input.lessonId)?input.lessonId:null;
 const result=retrieve(corpus,{question:input.question.trim(),examId:input.examId,lessonId});
 return [{status:result.covered?'notes':'not_covered',plan:PLAN,examId:input.examId,lessonId,passages:result.passages,citations:result.citations,scope:result.covered?result.scope:''},200];
}
async function readJSON(request,maxBytes=8192){if(!request.headers.get('content-type')?.startsWith('application/json'))throw Object.assign(Error('JSON required'),{status:415});const reader=request.body?.getReader();let raw='',size=0;if(reader){const decoder=new TextDecoder();while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>maxBytes){await reader.cancel();throw Object.assign(Error('Request too large'),{status:413});}raw+=decoder.decode(value,{stream:true});}raw+=decoder.decode();}if(enc.encode(raw).length>maxBytes)throw Object.assign(Error('Request too large'),{status:413});try{return JSON.parse(raw);}catch{throw Object.assign(Error('Invalid request'),{status:400});}}
export function makeApp({assets=ASSETS,gateway=signedGateway,fetcher=fetch,corpus=CORPUS}={}) {
 return {async fetch(request,env={}){
  const url=new URL(request.url),pathname=url.pathname;const actor=identity(request);
  try{
   if(!['GET','HEAD','POST'].includes(request.method))return text('Method not allowed',405);
   // Only the shell CSS, public SDK and request/dashboard script are unprotected.
   if(PUBLIC.has(pathname)&&['GET','HEAD'].includes(request.method)){
    const asset=assets[pathname];return asset?new Response(request.method==='HEAD'?null:bytes(asset),{headers:headers(asset.type)}):text('Not found',404);
   }
   if(!actor)return pathname.startsWith('/api/')?json({error:'Sign in with ChatGPT to continue.'},401):text(login(),200,'text/html; charset=utf-8');
   if(pathname==='/api/access/identity'&&request.method==='GET')return json(actor);
   if(request.method==='POST'){
    // Same-origin JSON POST only: no form submissions, credentialed CORS or GET mutations.
    if(request.headers.get('Origin')!==url.origin||request.headers.get('Sec-Fetch-Site')==='cross-site')return json({error:'Same-origin request required'},403);
    const input=await readJSON(request,pathname==='/api/progress'?3145728:8192);
    if(pathname==='/api/progress'){
     if(!input||typeof input.accountId!=='string'||input.accountId.length>240||!Array.isArray(input.events)||input.events.length>100)return json({error:'Invalid progress batch'},400);
     return json(await gateway(env,actor,'progress_push',{accountId:input.accountId,events:input.events}));
    }
    if(pathname==='/api/access/request'){
     if(typeof input.message!=='string'||input.message.length>500)return json({error:'Keep your message to 500 characters.'},400);
     return json(await gateway(env,actor,'request',{message:input.message}));
    }
    if(pathname==='/api/access/link'){
     if(typeof input.access_token!=='string'||input.access_token.length>6000)return json({error:'Sign in to verify your email.'},401);
     const auth=await fetcher(env.SUPABASE_URL+'/auth/v1/user',{headers:{apikey:env.SUPABASE_PUBLISHABLE_KEY,Authorization:'Bearer '+input.access_token},signal:AbortSignal.timeout(10000)});
     if(!auth.ok)return json({error:'Email verification failed. Sign in again.'},401);
     const user=await auth.json();
     if(!/^[0-9a-f-]{36}$/i.test(user.id||'')||!user.email_confirmed_at||user.is_anonymous)return json({error:'A verified email is required.'},403);
     return json(await gateway(env,actor,'link',{auth_user_id:user.id}));
    }
    if(pathname==='/api/assistant/ask'){const [body,status]=await askStudyLab(input,{actor,env,gateway,corpus});return json(body,status);}
    if(pathname==='/api/admin/action')return json(await gateway(env,actor,'admin_action',input));
    return json({error:'Not found'},404);
   }
   if(pathname==='/api/progress/profile')return json(await gateway(env,actor,'progress_profile'));
   if(pathname==='/api/progress')return json(await gateway(env,actor,'progress_read',{accountId:url.searchParams.get('account'),after:url.searchParams.get('after')||''}));
   if(pathname==='/api/access/status')return json(await gateway(env,actor,'status'));
   if(pathname==='/api/admin/list')return json(await gateway(env,actor,'admin_list',{kind:url.searchParams.get('kind'),offset:Number(url.searchParams.get('offset')||0)}));
   const access=await gateway(env,actor,'status');
   if(pathname==='/admin')return access.role==='admin'&&access.state==='approved'?text(shell(true),200,'text/html; charset=utf-8'):text('Administrator access required',403);
   if(pathname==='/access')return text(shell(),200,'text/html; charset=utf-8');
   if(access.state!=='approved'&&access.enforced!==false)return pathname==='/'||pathname==='/index.html'?text(shell(),200,'text/html; charset=utf-8'):json({error:'Approval required',state:access.state},403);
   // No storage origin, static binding or fallback serves these assets independently.
   let key=pathname==='/'?'/index.html':pathname;
   if(key==='/offline.html')return text(makeOffline(assets),200,'text/html; charset=utf-8');
   const asset=assets[key];if(!asset||key.startsWith('/access.'))return text('Not found',404);
   return new Response(request.method==='HEAD'?null:bytes(asset),{headers:headers(asset.type)});
  }catch(e){return pathname.startsWith('/api/')?json({error:e.status?e.message:'Access check unavailable. Please retry.'},e.status||503):text(`<!doctype html><html lang="en"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Access check unavailable</title><link rel="stylesheet" href="/access.css"><main><h1>We couldn’t check your access.</h1><p>Your saved progress has not been changed.</p><a class="btn" href="/">Try again</a></main></html>`,503,'text/html; charset=utf-8');}
 }};
}
export function makeOffline(assets){
 let html=assetText(assets['/index.html']).replace('<html lang="en">','<html lang="en" data-offline="true">');
 html=html.replace(/<link rel="stylesheet" href="((?:style|design)\.css)(?:\?[^"]*)?">/g, (_all,file) => {
  const css=assetText(assets['/'+file]).replace(/url\("(assets\/fonts\/[^"]+\.woff2)"\)/g, (_match,font) => {
    const asset=assets['/'+font];
    return asset ? 'url("data:font/woff2;base64,'+asset.body+'")' : 'url("'+font+'")';
  });
  return '<style>'+css+'</style>';
 });
 html=html.replace(/<script src="([^"]+)"><\/script>/g,(_all,src)=>{
  const name=src.split('?')[0];if(['assets/supabase.js','access-monitor.js','assistant.js'].includes(name))return '';
  let code=assetText(assets['/'+name]);for(const [p,a] of Object.entries(assets))if(/\.(png|jpg|docx)$/.test(p))code=code.split(p.slice(1)).join('data:'+a.type+';base64,'+a.body);
  return '<script>'+code.replace(/<\/script/gi,'<\\/script')+'</script>';
 });
 return html.replace('id="offlineDownload"','id="offlineDownload" hidden');
}
export default makeApp();
