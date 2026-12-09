// Live check of Ask Study Lab against Groq with a real key. Reads GROQ_API_KEY from the environment or
// from the untracked .env file and never prints it. Uses a stand-in approved member, not the database.
// Paces itself on Groq's remaining-token header so it measures normal answers, not the per-minute limit.
//   node scripts/verify-groq.mjs [--quick]
import fs from 'node:fs';import path from 'node:path';
import {makeApp,resetGroqState,GROQ} from '../worker/index.js';
import {buildCorpus} from './assistant-corpus.mjs';

const root=path.resolve(import.meta.dirname,'..');
let key=process.env.GROQ_API_KEY;
if(!key&&fs.existsSync(path.join(root,'.env')))key=fs.readFileSync(path.join(root,'.env'),'utf8').match(/^GROQ_API_KEY=(.+)$/m)?.[1]?.trim();
if(!key){console.error('GROQ_API_KEY not found in the environment or .env');process.exit(1);}
const env={GROQ_API_KEY:key},corpus=buildCorpus(path.join(root,'site'));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const resetMs=v=>{let ms=0;for(const [,n,u] of String(v||'').matchAll(/([\d.]+)(ms|h|m|s)/g))ms+=Number(n)*({ms:1,s:1000,m:60000,h:3600000})[u];return ms;};
const calls=[],headersSeen={};
// Records latency, token usage and rate-limit headers for every real Groq call.
const recording=async(url,init)=>{
 const model=JSON.parse(init.body).model,t=Date.now();const r=await fetch(url,init);const ms=Date.now()-t;
 const h=k=>r.headers.get(k);const info={model,status:r.status,ms,rpd:h('x-ratelimit-limit-requests'),rpdLeft:h('x-ratelimit-remaining-requests'),tpm:h('x-ratelimit-limit-tokens'),tpmLeft:h('x-ratelimit-remaining-tokens'),tpmReset:h('x-ratelimit-reset-tokens'),retryAfter:h('retry-after')};
 headersSeen[model]=[...r.headers.keys()].filter(k=>/ratelimit|retry|groq|x-request/.test(k));
 let body;try{body=await r.clone().json();}catch{}
 info.usage=body?.usage&&{prompt:body.usage.prompt_tokens,completion:body.usage.completion_tokens,total:body.usage.total_tokens,reasoning:body.usage.completion_tokens_details?.reasoning_tokens};
 if(!r.ok)info.error=body?.error&&{type:body.error.type,code:body.error.code,message:String(body.error.message||'').slice(0,160)};
 info.tier=body?.service_tier||body?.x_groq?.service_tier||null;calls.push(info);
 // Wait for the per-minute token window when it is nearly used up.
 if(Number(info.tpmLeft)<3500)await sleep(Math.min(resetMs(info.tpmReset)+500,65000));
 return r;
};
let n=0;
async function ask(question,examId,lessonId=null,history,fetcher=recording){
 const app=makeApp({assets:{},corpus,fetcher,gateway:async()=>({state:'approved',role:'member',enforced:true})});
 const t=Date.now();
 const r=await app.fetch(new Request('https://study.example/api/assistant/ask',{method:'POST',headers:{'oai-authenticated-user-id':'verify-'+(n++),'Origin':'https://study.example','Content-Type':'application/json'},body:JSON.stringify({question,examId,lessonId,history})}),env);
 return {...await r.json(),ms:Date.now()-t};
}
function report(label,question,examId,lessonId,b,history){
 const r={passages:b.passages||[]}; // the exact excerpts the server sent to the model
 const bad=(b.cited||[]).filter(i=>!r.passages[i-1]);
 const lessonsOk=(b.citations||[]).every(c=>corpus.lessons.some(l=>l.examId===examId&&l.id===c.lessonId));
 const call=calls.at(-1);
 console.log(`\n## ${label}\nQ: ${question}\nstatus=${b.status} model=${b.model||'-'} cached=${!!b.cached} groq=${b.model&&!b.cached?call?.ms+'ms':'-'} total=${b.ms}ms cites=${JSON.stringify(b.cited||[])} invalidCites=${bad.length} lessonsValid=${lessonsOk}${call&&b.model?` tokens=${JSON.stringify(call.usage)}`:''}`);
 if(b.answer)console.log('A: '+b.answer);if(b.note)console.log('NOTE: '+b.note);
 console.log('Lessons: '+(b.citations||[]).map(c=>c.examId+'/'+c.lessonId).join(', '));
 for(const i of b.cited||[])console.log(`  [${i}] ${r.passages[i-1]?.title} :: ${r.passages[i-1]?.text.slice(0,180)}…`);
 return b;
}
const quick=process.argv.includes('--quick'),only20b=process.argv.includes('--fallback-only');
const cases=[
 ['Final · open lesson','How does testosterone relate to aggression?','final','final-aggression'],
 ['Final · exam-wide','What are the Big Five personality traits?','final',null],
 ['Final · disorders','What is the difference between the positive and negative symptoms of schizophrenia?','final',null],
 ['Final · stress','What happens in the alarm stage of the general adaptation syndrome?','final',null],
 ['Exam 3 · scope','Is groupthink on the exam?','exam3',null],
 ['Exam 3 · development','What does object permanence mean and when does it develop?','exam3',null],
 ['Exam 2 · emotion','What did the pen-in-mouth study show about facial feedback?','exam2',null],
 ['Exam 1 · methods','What is the difference between random assignment and random sampling?','exam1',null],
 ['Ambiguous','What does it mean?','final',null],
 ['Ambiguous with lesson open','Can you explain this more simply?','final','final-traits'],
 ['Outside the course','What is the capital of France?','final',null],
 ['Related but not covered','What did Carl Jung say about synchronicity?','final',null]
];
if(!only20b)for(const [label,q,e,l] of quick?cases.slice(0,3):cases)report(label,q,e,l,await ask(q,e,l));
if(!only20b){const first=await ask(cases[0][1],'final','final-aggression');
const history=[{q:cases[0][1],a:first.answer||''}];
report('Follow-up (history)','Why does the prison sample matter?','final','final-aggression',await ask('Why does the prison sample matter?','final','final-aggression',history),history);
const rep=await ask(cases[1][1],'final');console.log(`\n## Cache\nrepeat question: cached=${!!rep.cached} ${rep.ms}ms (no Groq call: ${calls.length})`);}
// Fallback 120b → 20b: the primary is made to fail locally (no real quota spent on it).
resetGroqState();
const primaryLimited=async(url,init)=>JSON.parse(init.body).model===GROQ.models[0]?new Response(JSON.stringify({error:{message:'simulated limit',type:'tokens'}}),{status:429,headers:{'retry-after':'5'}}):recording(url,init);
for(const [q,e,l] of [['What is temperament?','final',null],['What are the positive and negative symptoms of schizophrenia?','final',null],['What is object permanence?','exam3',null],['How does testosterone relate to aggression?','final','final-aggression']])
 report('Fallback to gpt-oss-20b (real 20b call)',q,e,l,await ask(q,e,l,undefined,primaryLimited));
// Fallback 20b → passages: both fail locally, no real call.
resetGroqState();
const none=await ask('What is temperament?','final',null,undefined,async()=>new Response('{}',{status:429,headers:{'retry-after':'5'}}));
console.log(`\n## Both models limited\nstatus=${none.status} passages=${none.passages?.length} note=${none.note}`);
const by=m=>calls.filter(c=>c.model===m&&c.status===200);
console.log('\n## Calls\n'+calls.map(c=>`${c.model.replace('openai/','')} ${c.status} ${c.ms}ms rpd=${c.rpdLeft}/${c.rpd} tpm=${c.tpmLeft}/${c.tpm} tier=${c.tier} usage=${JSON.stringify(c.usage)}${c.error?' err='+JSON.stringify(c.error):''}`).join('\n'));
for(const m of GROQ.models){const ok=by(m);if(!ok.length)continue;const t=ok.map(c=>c.usage?.total||0),p=ok.map(c=>c.usage?.prompt||0),ms=ok.map(c=>c.ms).sort((a,b)=>a-b);
 console.log(`${m}: ${ok.length} ok · avg total ${Math.round(t.reduce((a,b)=>a+b,0)/ok.length)} tok (prompt ${Math.round(p.reduce((a,b)=>a+b,0)/ok.length)}) · max ${Math.max(...t)} · latency median ${ms[ms.length>>1]}ms max ${ms.at(-1)}ms`);}
console.log('Rate-limit headers returned: '+JSON.stringify(headersSeen));
