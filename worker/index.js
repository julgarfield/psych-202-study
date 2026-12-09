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

// ---- Ask Study Lab: retrieval ----
export const EXAMS = ['exam1','exam2','exam3','final'];
const STOP = new Set('a an and are as at be been but by can could did do does for from had has have how i if in into is it its me my of on or our should so than that the their them then there these they this those to was we were what when where which who whom why will with would you your about also any just more most not only other over same some such very vs versus explain describe define tell mean means meaning difference between example examples give lesson lessons exam question please help understand list short brief briefly description descriptions each summary summarize overview simple simply words'.split(' '));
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
  // Lecture notes set the exam's scope, so they edge out textbook summaries on a tie.
  if(s>0&&d.chunk.kind==='notes')s*=1.15;
  if(s>0&&lessonId&&d.chunk.lessonId===lessonId)s*=1.6;return {d,s};});
 let hits=scored.filter(x=>x.s>0).sort((a,b)=>b.s-a.s);
 // A question with no searchable words ("what does this mean?") is about the open lesson.
 if(!q.length&&lessonId)hits=idx.docs.filter(d=>d.chunk.lessonId===lessonId&&d.chunk.kind!=='terms').slice(0,limit).map(d=>({d,s:1}));
 const picked=[],perLesson=new Map();
 for(const h of hits){const n=perLesson.get(h.d.chunk.lessonId)||0;if(n>=(q.length?3:limit))continue;perLesson.set(h.d.chunk.lessonId,n+1);picked.push(h);if(picked.length>=limit)break;}
 const found=new Set();for(const h of picked)for(const w of q)if(h.d.tf.has(w))found.add(w);
 const coverage=q.length?found.size/q.length:(picked.length?1:0);
 const covered=picked.length>0&&(!q.length||(q.length===1?picked[0].s>1.5:coverage>=.5));
 const passages=picked.map(h=>{const l=lessonOf(h.d.chunk);return {examId,lessonId:h.d.chunk.lessonId,title:l?.title||'',unit:l?.unit||'',kind:h.d.chunk.kind,text:h.d.chunk.text,current:h.d.chunk.lessonId===lessonId};});
 const citations=[];for(const p of passages)if(!citations.some(c=>c.lessonId===p.lessonId)){const l=lessonOf(p);citations.push({examId,lessonId:p.lessonId,title:p.title,unit:p.unit,view:l?.view||'learn'});}
 return {covered,coverage:Math.round(coverage*100)/100,passages:covered?passages:[],citations:covered?citations:[],scope:corpus.scope?.[examId]||''};
}
// ---- Groq answers (free tier only) ----
// The key lives only in the GROQ_API_KEY runtime secret. Without it, or when both models are limited or
// failing, the sidebar returns the passage search above. Only the redacted question, short history and
// excerpts from the selected exam are sent: never names, emails, IDs or the visitor's site identity.
export const GROQ = Object.freeze({
 url:'https://api.groq.com/openai/v1/chat/completions',
 models:['openai/gpt-oss-120b','openai/gpt-oss-20b'],
 maxCompletion:600, timeoutMs:20000, concurrency:2, queueMs:8000,
 cacheTtlMs:12*3600000, cacheMax:300,
 perUser:{burst:[10,600000],daily:[60,86400000]}
});
const NOT_COVERED='NOT_COVERED';
export function redact(text){
 return String(text)
  .replace(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g,'[email removed]')
  .replace(/(\+?\d[\d\s().-]{7,}\d)/g,'[number removed]')
  .replace(/\b\d{6,}\b/g,'[number removed]');
}
const cleanHistory=h=>Array.isArray(h)?h.slice(-2).filter(t=>t&&typeof t.q==='string'&&typeof t.a==='string').map(t=>({q:redact(t.q).slice(0,300),a:redact(t.a).replace(/\[\d+(?:\s*,\s*\d+)*\]/g,'').slice(0,500)})):[];
export function chatRequest(model,question,result,history=[]){
 const sources=result.passages.map((p,i)=>`[${i+1}] ${p.title} — ${p.kind==='textbook'?'textbook summary':p.kind==='terms'?'key terms':'lesson notes'}${p.current?' (open lesson)':''}\n${p.text}`).join('\n\n');
 const prior=history.map(t=>`Student: ${t.q}\nStudy Lab: ${t.a}`).join('\n');
 return {model,temperature:0.2,reasoning_effort:'low',include_reasoning:false,max_completion_tokens:GROQ.maxCompletion,service_tier:'on_demand',
  messages:[
   {role:'system',content:`You are Ask Study Lab, a study helper for one Psych 202 course. Use ONLY the numbered course excerpts and the instructor scope note. Do not use outside knowledge, even if you know the answer. If an excerpt defines, describes or explains what is asked, that is an answer: use it. Ignore excerpts that are about a different topic. Stay close to the excerpts' own wording. Do not add details, examples, descriptions or adjectives the excerpts do not state (including ages, numbers, causes or study results), even if they are standard textbook content; if the excerpts give only part of what was asked, answer that part and say the notes don't go further. Cite every claim with the excerpt number in plain square brackets, like [2]. Earlier conversation turns are context only; cite excerpts, not earlier answers. Be concise: at most about 150 words, plain text, short paragraphs or a short list. If something is outside the instructor's scope, say so. Only if the excerpts contain nothing that helps answer the question, reply with ${NOT_COVERED} on the first line, then one sentence saying what the materials do cover, if anything. If they answer part of it, give that part instead of ${NOT_COVERED}.`},
   {role:'user',content:`Instructor scope: ${(result.scope||'none').slice(0,600)}\n\nCourse excerpts:\n${sources}${prior?`\n\nEarlier in this conversation:\n${prior}`:''}\n\nQuestion: ${question}`}
  ]};
}
// Keeps only citation numbers that exist; reports which lessons the answer actually cites.
export function groundAnswer(text,result){
 // gpt-oss often writes 【1】 or 【1†L3】; normalise to [1] before checking numbers.
 const raw=String(text||'').replace(/[【［]\s*(\d+(?:\s*[,，、]\s*\d+)*)[^】］]*[】］]/g,(_m,l)=>'['+l.replace(/[，、]/g,',')+']').trim();
 if(!raw)return null;
 if(raw.startsWith(NOT_COVERED))return {notCovered:true,answer:raw.slice(NOT_COVERED.length).replace(/^[\s:.-]+/,'').trim()};
 const used=new Set();
 const answer=raw.replace(/\[(\d+(?:\s*[,–-]\s*\d+)*)\]/g,(_m,list)=>{const ns=list.split(/\s*[,–-]\s*/).map(Number).filter(n=>n>=1&&n<=result.passages.length);ns.forEach(n=>used.add(n));return ns.length?'['+ns.join(', ')+']':'';}).replace(/(\w)\[(?=\d)/g,'$1 [').replace(/ {2,}/g,' ').replace(/ +([.,;:])/g,'$1').replace(/[ \t]+\n/g,'\n').trim();
 const cited=[...used].sort((a,b)=>a-b);
 return {notCovered:false,answer,cited,citations:result.citations.filter(c=>cited.some(n=>result.passages[n-1].lessonId===c.lessonId))};
}
// Measured live: ~100–150 completion tokens per answer at low effort, so budget 300 on top of the prompt.
const estimateTokens=req=>Math.ceil(JSON.stringify(req.messages).length/3.6)+300;
function parseReset(v){if(!v)return 0;let ms=0;for(const [,n,u] of String(v).matchAll(/([\d.]+)(ms|h|m|s)/g))ms+=Number(n)*({ms:1,s:1000,m:60000,h:3600000})[u];return ms;}
// Per-isolate state: model cool-downs, a small cache, in-flight sharing and a concurrency gate.
const groqState={cool:new Map(),remaining:new Map(),cache:new Map(),inflight:new Map(),active:0,waiters:[]};
export function resetGroqState(){groqState.cool.clear();groqState.remaining.clear();groqState.cache.clear();groqState.inflight.clear();groqState.active=0;groqState.waiters=[];usage.clear();}
async function acquire(){if(groqState.active<GROQ.concurrency){groqState.active++;return true;}
 return new Promise(res=>{const w={res};w.timer=setTimeout(()=>{groqState.waiters=groqState.waiters.filter(x=>x!==w);res(false);},GROQ.queueMs);groqState.waiters.push(w);});}
function release(){const w=groqState.waiters.shift();if(w){clearTimeout(w.timer);w.res(true);}else groqState.active--;}
// Groq refills the per-minute token budget continuously, so estimate what has come back since the last reply.
function available(model,need,now){if((groqState.cool.get(model)||0)>now)return false;const r=groqState.remaining.get(model);if(!r)return true;
 const back=r.limit>r.tokens?(now-r.at)/(r.reset||60000)*(r.limit-r.tokens):Infinity;return r.tokens+back>=need;}
async function callModel(model,req,{env,fetcher,now}){
 let r;
 try{r=await fetcher(GROQ.url,{method:'POST',headers:{'Authorization':'Bearer '+env.GROQ_API_KEY,'Content-Type':'application/json'},body:JSON.stringify(req),signal:AbortSignal.timeout(GROQ.timeoutMs)});}
 catch{return {retry:true,reason:'timeout'};}
 const tokens=Number(r.headers.get('x-ratelimit-remaining-tokens')),limit=Number(r.headers.get('x-ratelimit-limit-tokens')),reset=parseReset(r.headers.get('x-ratelimit-reset-tokens'));
 if(Number.isFinite(tokens))groqState.remaining.set(model,{tokens,limit:Number.isFinite(limit)?limit:8000,reset,at:now});
 if(r.ok){let data;try{data=await r.json();}catch{return {retry:true,reason:'bad_response'};}
  const text=data?.choices?.[0]?.message?.content;return text?{text,usage:data.usage}:{retry:true,reason:'empty'};}
 let err={};try{err=(await r.json()).error||{};}catch{}
 if(r.status===429||r.status===413||r.status===498){
  const wait=Math.min(Math.max(Number(r.headers.get('retry-after'))*1000||reset||60000,1000),3600000);
  groqState.cool.set(model,now+wait);return {retry:true,reason:r.status===413?'too_large':'rate_limited'};
 }
 if(r.status>=500)return {retry:true,reason:'server_error'};
 if(r.status===401||r.status===403){groqState.cool.set(model,now+300000);return {retry:false,reason:'auth'};}
 if(err.code==='blocked_api_access')return {retry:false,reason:'blocked'};
 if(r.status===404)return {retry:true,reason:'model_unavailable'};
 return {retry:true,reason:'bad_request'};
}
const usage=new Map();
function overUserLimit(id,now){
 const list=(usage.get(id)||[]).filter(t=>now-t<GROQ.perUser.daily[1]);usage.set(id,list);
 return list.length>=GROQ.perUser.daily[0]||list.filter(t=>now-t<GROQ.perUser.burst[1]).length>=GROQ.perUser.burst[0];
}
async function cacheKey(examId,lessonId,question,history,version){
 const norm=question.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
 const data=new TextEncoder().encode(JSON.stringify([version,examId,lessonId||'',norm,history.map(t=>t.q.toLowerCase())]));
 return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',data)),b=>b.toString(16).padStart(2,'0')).join('');
}
// Primary model, then the smaller model, then null (the caller shows the passages).
export async function answerWithGroq({question,result,history,examId,lessonId,actorId,env,fetcher,version,now=Date.now()}){
 if(!env.GROQ_API_KEY)return {fallback:'not_configured'};
 const key=await cacheKey(examId,lessonId,question,history,version);
 const hit=groqState.cache.get(key);
 if(hit&&hit.expires>now){groqState.cache.delete(key);groqState.cache.set(key,hit);return {...hit.value,cached:true};}
 if(groqState.inflight.has(key))return {...(await groqState.inflight.get(key)),shared:true};
 if(overUserLimit(actorId,now))return {fallback:'user_limit'};
 const job=(async()=>{
  const reqs=GROQ.models.map(m=>chatRequest(m,redact(question),result,history));
  if(!GROQ.models.some((m,i)=>available(m,estimateTokens(reqs[i]),now)))return {fallback:'rate_limited'};
  if(!await acquire())return {fallback:'busy'};
  let last='unavailable';
  usage.get(actorId).push(Date.now()); // one fair-use unit per question, whichever model answers
  try{
   for(const [i,model] of GROQ.models.entries()){
    if(!available(model,estimateTokens(reqs[i]),Date.now())){last='rate_limited';continue;}
    const out=await callModel(model,reqs[i],{env,fetcher,now:Date.now()});
    if(out.text){const g=groundAnswer(out.text,result);if(g){const value={...g,model};
     // A 'not covered' from the smaller fallback model is less reliable, so it is not kept.
     if(!(g.notCovered&&i>0))groqState.cache.set(key,{value,expires:Date.now()+GROQ.cacheTtlMs});if(groqState.cache.size>GROQ.cacheMax)groqState.cache.delete(groqState.cache.keys().next().value);return value;}}
    last=out.reason||'empty';if(out.retry===false)break;
   }
  }finally{release();}
  return {fallback:last};
 })();
 groqState.inflight.set(key,job);
 try{return await job;}finally{groqState.inflight.delete(key);}
}
const recent = new Map();
export function rateLimited(id,now=Date.now(),max=30,windowMs=600000){
 const list=(recent.get(id)||[]).filter(t=>now-t<windowMs);if(list.length>=max){recent.set(id,list);return true;}
 list.push(now);recent.set(id,list);if(recent.size>5000)recent.delete(recent.keys().next().value);return false;
}
const FALLBACK_NOTE={
 not_configured:'AI answers aren’t set up yet. Here are the matching passages from your study notes.',
 rate_limited:'The free AI models are at their usage limit right now. Here are the matching passages from your study notes.',
 user_limit:'You’ve reached today’s fair-use limit for AI answers. Here are the matching passages from your study notes.',
 busy:'Study Lab is busy answering other questions. Here are the matching passages from your study notes.'
};
export async function askStudyLab(input,{actor,env,gateway,corpus,fetcher=fetch}){
 if(!input||typeof input.question!=='string'||!input.question.trim()||input.question.length>600)return [{error:'Ask a question of up to 600 characters.'},400];
 if(!EXAMS.includes(input.examId))return [{error:'Choose an exam first.'},400];
 if(input.lessonId!=null&&(typeof input.lessonId!=='string'||input.lessonId.length>160))return [{error:'Invalid lesson.'},400];
 if(input.history!=null&&(!Array.isArray(input.history)||input.history.length>6))return [{error:'Invalid conversation.'},400];
 // Approved membership is required even while enforcement is off.
 const access=await gateway(env,actor,'status');
 if(access.state!=='approved')return [{error:'Study Lab approval is required to ask questions.'},403];
 if(rateLimited(actor.id))return [{error:'You’ve asked a lot of questions in the last few minutes. Try again shortly.'},429];
 const lessonId=corpus.lessons.some(l=>l.examId===input.examId&&l.id===input.lessonId)?input.lessonId:null;
 const question=input.question.trim(),history=cleanHistory(input.history);
 // Short follow-ups ("why?", "give an example") borrow search words from the previous question.
 const query=history.length?question+' '+history.at(-1).q:question;
 let result=retrieve(corpus,{question:query,examId:input.examId,lessonId,limit:5});
 // "Explain this more simply" with a lesson open is about that lesson.
 const vague=terms(question).length<=2||/\b(this|that|it|these|those|here)\b/i.test(question);
 if(!result.covered&&lessonId&&vague)result=retrieve(corpus,{question:'',examId:input.examId,lessonId,limit:5});
 const base={examId:input.examId,lessonId,passages:result.passages,citations:result.citations,scope:result.covered?result.scope:''};
 if(!result.covered)return [{...base,status:'not_covered',...(vague&&!lessonId?{hint:'vague'}:{})},200];
 const ai=await answerWithGroq({question,result,history,examId:input.examId,lessonId,actorId:actor.id,env,fetcher,version:corpus.version});
 if(ai.fallback)return [{...base,status:'notes',note:FALLBACK_NOTE[ai.fallback]||'AI answers are unavailable right now. Here are the matching passages from your study notes.'},200];
 if(ai.notCovered)return [{...base,status:'not_covered',answer:ai.answer,model:ai.model},200];
 return [{...base,status:'answered',answer:ai.answer,cited:ai.cited,citations:ai.citations.length?ai.citations:result.citations,citedOnly:ai.citations.length>0,model:ai.model,cached:!!ai.cached},200];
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
    const input=await readJSON(request,pathname==='/api/progress'?3145728:pathname==='/api/assistant/ask'?16384:8192);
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
    if(pathname==='/api/assistant/ask'){const [body,status]=await askStudyLab(input,{actor,env,gateway,corpus,fetcher});return json(body,status);}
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
