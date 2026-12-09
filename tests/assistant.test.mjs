import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
import {makeApp,retrieve,chatRequest,groundAnswer,redact,rateLimited,resetGroqState,GROQ} from '../worker/index.js';
import {buildCorpus} from '../scripts/assistant-corpus.mjs';

const corpus=buildCorpus(new URL('../site',import.meta.url).pathname);
const app=(state='approved',enforced=true,calls=[],fetcher)=>makeApp({assets:{},corpus,fetcher,gateway:async(_env,actor,op)=>{calls.push({actor,op});return {state,role:'member',enforced};}});
let n=0;
const ask=(data,{id='student-'+(n++),origin='https://study.example',headers={}}={})=>new Request('https://study.example/api/assistant/ask',{method:'POST',headers:{'oai-authenticated-user-id':id,'Origin':origin,'Content-Type':'application/json',...headers},body:JSON.stringify(data)});

test('corpus covers every exam with lesson ids, notes, textbook summaries and scope guidance',()=>{
 for(const exam of ['exam1','exam2','exam3','final']){assert(corpus.lessons.some(l=>l.examId===exam));assert(corpus.chunks.filter(c=>c.examId===exam).length>100);}
 assert(corpus.chunks.some(c=>c.examId==='final'&&c.kind==='textbook'));
 assert(corpus.scope.final.includes('skip 16-5'));assert(/groupthink/i.test(corpus.scope.exam3));
 for(const c of corpus.chunks)assert(corpus.lessons.some(l=>l.examId===c.examId&&l.id===c.lessonId),c.lessonId);
});

test('retrieval starts with the open lesson and cites lessons from the selected exam only',()=>{
 const r=retrieve(corpus,{question:'How does testosterone relate to aggression?',examId:'final',lessonId:'final-aggression'});
 assert(r.covered);assert.equal(r.citations[0].lessonId,'final-aggression');assert(r.passages[0].current);
 assert(r.citations.every(c=>c.examId==='final'));
 const open=retrieve(corpus,{question:'what does this mean?',examId:'final',lessonId:'final-aggression'});
 assert(open.covered);assert(open.passages.every(p=>p.lessonId==='final-aggression'));
});

test('questions the materials do not answer are reported as not covered',()=>{
 for(const q of ['What is the capital of France?','Explain the stock market crash of 1929','How do I file my taxes?']){
  const r=retrieve(corpus,{question:q,examId:'final'});assert.equal(r.covered,false,q);assert.equal(r.passages.length,0);
 }
});

test('without a Groq key, approved members get cited passages and no model is called',async()=>{
 resetGroqState();const calls=[],fetched=[];const r=await app('approved',true,calls,async(...a)=>{fetched.push(a);throw Error('no network');}).fetch(ask({question:'What is the Big Five?',examId:'final',lessonId:null}));
 assert.equal(r.status,200);const body=await r.json();
 assert.equal(body.status,'notes');assert.match(body.note,/aren’t set up/);assert(body.citations.length>0);assert(!('answer' in body));
 assert.deepEqual(calls.map(c=>c.op),['status']);assert.equal(fetched.length,0);
 assert.equal(r.headers.get('Cache-Control'),'private, no-store, max-age=0');
 const src=fs.readFileSync(new URL('../worker/index.js',import.meta.url),'utf8');
 assert(!/gsk_[A-Za-z0-9]{8}|OPENAI_API_KEY|sk-[A-Za-z0-9]{8}/.test(src),'no key in source');
 assert(!fs.readFileSync(new URL('../site/assistant.js',import.meta.url),'utf8').includes('groq.com'),'browser never calls Groq');
});

test('membership is enforced server-side, even while enforcement is off',async()=>{
 for(const state of ['pending','unrequested','rejected','revoked']){
  for(const enforced of [true,false]){const r=await app(state,enforced).fetch(ask({question:'aggression',examId:'final'}));assert.equal(r.status,403,state+enforced);const b=await r.json();assert(!b.passages);}
 }
 const anon=await app().fetch(new Request('https://study.example/api/assistant/ask',{method:'POST',headers:{'Origin':'https://study.example','Content-Type':'application/json'},body:'{"question":"x","examId":"final"}'}));
 assert.equal(anon.status,401);
 assert.equal((await app().fetch(ask({question:'aggression',examId:'final'},{origin:'https://evil.example'}))).status,403);
});

test('input is validated and unknown lesson ids are ignored',async()=>{
 const a=app();
 assert.equal((await a.fetch(ask({question:'',examId:'final'}))).status,400);
 assert.equal((await a.fetch(ask({question:'x'.repeat(601),examId:'final'}))).status,400);
 assert.equal((await a.fetch(ask({question:'aggression',examId:'exam9'}))).status,400);
 const r=await (await a.fetch(ask({question:'aggression',examId:'final',lessonId:'not-a-lesson'}))).json();assert.equal(r.lessonId,null);
});

test('rate limit applies per visitor',()=>{
 const t=1e12;for(let i=0;i<30;i++)assert.equal(rateLimited('rl-user',t+i),false);
 assert.equal(rateLimited('rl-user',t+31),true);assert.equal(rateLimited('rl-other',t+31),false);assert.equal(rateLimited('rl-user',t+700000),false);
});

const ENV={GROQ_API_KEY:'test-key-not-real'};
const groqReply=(content,status=200,headers={})=>new Response(JSON.stringify(status===200?{choices:[{message:{content}}],usage:{total_tokens:900}}:{error:{message:content,type:'rate_limit_exceeded'}}),{status,headers:{'Content-Type':'application/json','x-ratelimit-remaining-tokens':'7000','x-ratelimit-reset-tokens':'7.5s',...headers}});
const askWith=async(fetcher,data,opts)=>{const a=makeApp({assets:{},corpus,fetcher,gateway:async()=>({state:'approved',role:'member',enforced:true})});const r=await a.fetch(ask(data,opts),ENV);return {status:r.status,body:await r.json()};};

test('Groq answers use the primary model, low effort, and only the redacted question plus excerpts',async()=>{
 resetGroqState();const sent=[];
 const {body}=await askWith(async(url,init)=>{sent.push({url,init,req:JSON.parse(init.body)});return groqReply('Testosterone was linked with aggression in both prison samples [1]. Context matters too [2].');},{question:'How does testosterone relate to aggression? email me at kid@school.edu',examId:'final',lessonId:'final-aggression'},{id:'secret-site-id',headers:{'oai-authenticated-user-email':'kid@school.edu','oai-authenticated-user-full-name':'Kid Name'}});
 assert.equal(body.status,'answered');assert.equal(body.model,'openai/gpt-oss-120b');assert(body.citedOnly);
 assert.equal(sent.length,1);const {url,init,req}=sent[0];
 assert.equal(url,'https://api.groq.com/openai/v1/chat/completions');assert.equal(init.headers.Authorization,'Bearer test-key-not-real');
 assert.equal(req.model,'openai/gpt-oss-120b');assert.equal(req.reasoning_effort,'low');assert.equal(req.service_tier,'on_demand');assert(req.max_completion_tokens<=1000);
 const wire=init.body;for(const s of ['secret-site-id','kid@school.edu','Kid Name','test-key'])assert(!wire.includes(s),s);
 assert(!('user' in req));
 // Citations point at the lessons the excerpts came from.
 const r=retrieve(corpus,{question:'How does testosterone relate to aggression? email me at kid@school.edu',examId:'final',lessonId:'final-aggression',limit:5});
 assert.deepEqual(body.citations.map(c=>c.lessonId),[...new Set([r.passages[0].lessonId,r.passages[1].lessonId])]);
 assert(!JSON.stringify(body).includes('test-key'));
});

test('rate-limited primary falls back to gpt-oss-20b, then to passages when both are limited',async()=>{
 resetGroqState();const models=[];
 let out=await askWith(async(_u,init)=>{const m=JSON.parse(init.body).model;models.push(m);return m.includes('120b')?groqReply('Rate limit reached for tokens per minute',429,{'retry-after':'30'}):groqReply('Big Five answer [1].');},{question:'What are the Big Five traits?',examId:'final'});
 assert.deepEqual(models,['openai/gpt-oss-120b','openai/gpt-oss-20b']);assert.equal(out.body.model,'openai/gpt-oss-20b');
 // The primary is now cooling down, so the next question goes straight to 20b.
 models.length=0;out=await askWith(async(_u,init)=>{models.push(JSON.parse(init.body).model);return groqReply('limit',429,{'retry-after':'60'});},{question:'What did Eysenck propose about extraversion?',examId:'final'});
 assert.deepEqual(models,['openai/gpt-oss-20b']);assert.equal(out.body.status,'notes');assert.match(out.body.note,/usage limit/);assert(out.body.passages.length>0);
 // Both cooling down: no network call at all.
 models.length=0;out=await askWith(async()=>{models.push('x');return groqReply('x');},{question:'What is conscientiousness?',examId:'final'});
 assert.equal(models.length,0);assert.equal(out.body.status,'notes');
});

test('server errors, timeouts and bad keys degrade to passages without breaking the request',async()=>{
 resetGroqState();let n=0;
 let out=await askWith(async()=>{n++;return new Response('{}',{status:503});},{question:'What are the Big Five traits?',examId:'final'});
 assert.equal(n,2);assert.equal(out.status,200);assert.equal(out.body.status,'notes');
 resetGroqState();n=0;out=await askWith(async()=>{n++;throw new DOMException('timeout','TimeoutError');},{question:'What are the Big Five traits?',examId:'final'});
 assert.equal(n,2);assert.equal(out.body.status,'notes');
 resetGroqState();n=0;out=await askWith(async()=>{n++;return groqReply('Invalid API Key',401);},{question:'What are the Big Five traits?',examId:'final'});
 assert.equal(n,1,'a bad key is not retried on the second model');assert.equal(out.body.status,'notes');
});

test('identical questions in the same exam and lesson are cached; concurrent duplicates share one call',async()=>{
 resetGroqState();let n=0;const slow=async()=>{n++;await new Promise(r=>setTimeout(r,30));return groqReply('Traits are stable dispositions [1].');};
 const q={question:'What is a trait?',examId:'final',lessonId:'final-traits'};
 const [a,b]=await Promise.all([askWith(slow,q),askWith(slow,{...q,question:'what is a TRAIT'})]);
 assert.equal(n,1);assert.equal(a.body.answer,b.body.answer);
 const c=await askWith(slow,q);assert.equal(n,1);assert.equal(c.body.cached,true);
 await askWith(slow,{...q,lessonId:'final-biology'});assert.equal(n,2,'different lesson context is a different cache entry');
});

test('NOT_COVERED replies, invalid citation numbers and fair-use limits are handled',async()=>{
 resetGroqState();
 let out=await askWith(async()=>groqReply('NOT_COVERED\nThe notes cover trait theory but not that test.'),{question:'What does the Myers-Briggs say about extraversion traits?',examId:'final'});
 assert.equal(out.body.status,'not_covered');assert.match(out.body.answer,/trait theory/);
 const r=retrieve(corpus,{question:'Big Five traits',examId:'final',limit:5});
 const g=groundAnswer('Openness is one trait [1]. Made up [9]. Range [1, 7].',r);assert(!g.answer.includes('[9]'));assert(g.answer.includes('[1]'));assert.deepEqual(g.cited,[1]);
 resetGroqState();let calls=0;const ok=async()=>{calls++;return groqReply('Answer [1].');};
 for(let i=0;i<GROQ.perUser.burst[0];i++)await askWith(ok,{question:'Big Five trait number '+['one','two','three','four','five','six','seven','eight','nine','ten','eleven'][i],examId:'final'},{id:'busy-student'});
 out=await askWith(ok,{question:'Big Five openness again',examId:'final'},{id:'busy-student'});
 assert.equal(calls,GROQ.perUser.burst[0]);assert.equal(out.body.status,'notes');assert.match(out.body.note,/fair-use/);
});

test('follow-ups send at most two short prior turns and redact personal details',()=>{
 assert.equal(redact('call 608-555-1234 or mail a.b@c.org, id 9081234567'),'call [number removed] or mail [email removed], id [number removed]');
 const r=retrieve(corpus,{question:'testosterone aggression',examId:'final',lessonId:'final-aggression',limit:5});
 const req=chatRequest('openai/gpt-oss-120b','Why?',r,[{q:'testosterone?',a:'Linked [1].'}]);
 const user=req.messages[1].content;assert(user.includes('Earlier in this conversation'));assert(user.includes('Question: Why?'));
 assert(JSON.stringify(req.messages).length<9000,'prompt stays well under the 8K TPM budget');
 assert.match(req.messages[0].content,/ONLY the numbered course excerpts/);
});

test('live findings: 【n】 citations are recognised; vague questions use the open lesson or ask for a topic',async()=>{
 const r=retrieve(corpus,{question:'testosterone aggression',examId:'final',lessonId:'final-aggression',limit:5});
 const g=groundAnswer('Linked【1】【2】. More【1†L3-L5】 and 【1, 3】.',r);assert.deepEqual(g.cited,[1,2,3]);assert(!/[【】]/.test(g.answer));
 resetGroqState();const sent=[];
 let out=await askWith(async(_u,init)=>{sent.push(JSON.parse(init.body));return groqReply('Traits are stable dispositions [1].');},{question:'Can you explain this more simply?',examId:'final',lessonId:'final-traits'});
 assert.equal(out.body.status,'answered');assert(out.body.passages.every(p=>p.lessonId==='final-traits'));assert.equal(sent.length,1);
 out=await askWith(async()=>{throw Error('should not call');},{question:'What does it mean?',examId:'final'});
 assert.equal(out.body.status,'not_covered');assert.equal(out.body.hint,'vague');
});

test('a nearly spent per-minute budget routes to 20b, and refills over time back to 120b',async()=>{
 resetGroqState();const models=[];let t0=Date.now();
 const f=async(_u,init)=>{const m=JSON.parse(init.body).model;models.push(m);return groqReply('Answer [1].',200,{'x-ratelimit-remaining-tokens':m.includes('120b')?'200':'7000','x-ratelimit-limit-tokens':'8000','x-ratelimit-reset-tokens':'0.05s'});};
 await askWith(f,{question:'What is a trait?',examId:'final'});
 await askWith(f,{question:'What is temperament?',examId:'final'});
 assert.deepEqual(models,['openai/gpt-oss-120b','openai/gpt-oss-20b']);
 await new Promise(r=>setTimeout(r,80));
 await askWith(f,{question:'What is neuroticism?',examId:'final'});assert.equal(models.at(-1),'openai/gpt-oss-120b');
});
