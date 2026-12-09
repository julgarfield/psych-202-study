// Live check of Ask Study Lab against Groq with a real key. Reads GROQ_API_KEY from the environment or
// from the untracked .env file; never prints it. Uses a stand-in approved member, not the database.
//   node scripts/verify-groq.mjs
import fs from 'node:fs';import path from 'node:path';
import {makeApp,retrieve,resetGroqState,GROQ} from '../worker/index.js';
import {buildCorpus} from './assistant-corpus.mjs';

const root=path.resolve(import.meta.dirname,'..');
let key=process.env.GROQ_API_KEY;
if(!key&&fs.existsSync(path.join(root,'.env')))key=fs.readFileSync(path.join(root,'.env'),'utf8').match(/^GROQ_API_KEY=(.+)$/m)?.[1]?.trim();
if(!key){console.error('GROQ_API_KEY not found in the environment or .env');process.exit(1);}
const env={GROQ_API_KEY:key},corpus=buildCorpus(path.join(root,'site'));
const limits={};
const recording=async(url,init)=>{const r=await fetch(url,init);const model=JSON.parse(init.body).model;
 limits[model]={status:r.status,requestsPerDay:r.headers.get('x-ratelimit-limit-requests'),remainingRequests:r.headers.get('x-ratelimit-remaining-requests'),tokensPerMinute:r.headers.get('x-ratelimit-limit-tokens'),remainingTokens:r.headers.get('x-ratelimit-remaining-tokens')};
 return r;};
let n=0;
async function ask(question,examId,lessonId=null,fetcher=recording,history){
 const app=makeApp({assets:{},corpus,fetcher,gateway:async()=>({state:'approved',role:'member',enforced:true})});
 const r=await app.fetch(new Request('https://study.example/api/assistant/ask',{method:'POST',headers:{'oai-authenticated-user-id':'verify-'+(n++),'Origin':'https://study.example','Content-Type':'application/json'},body:JSON.stringify({question,examId,lessonId,history})}),env);
 return r.json();
}
function report(label,question,examId,lessonId,b){
 const r=retrieve(corpus,{question,examId,lessonId,limit:5});
 const bad=(b.cited||[]).filter(i=>!r.passages[i-1]);
 const lessonsOk=(b.citations||[]).every(c=>corpus.lessons.some(l=>l.examId===examId&&l.id===c.lessonId));
 console.log(`\n## ${label}\nQ: ${question}\nstatus=${b.status} model=${b.model||'-'} cached=${!!b.cached} cites=${JSON.stringify(b.cited||[])} invalid=${bad.length} lessonsValid=${lessonsOk}`);
 if(b.answer)console.log(b.answer);if(b.note)console.log('NOTE: '+b.note);
 console.log('Lessons: '+(b.citations||[]).map(c=>c.examId+'/'+c.lessonId).join(', '));
 for(const i of b.cited||[])console.log(`  [${i}] ${r.passages[i-1]?.title} :: ${r.passages[i-1]?.text.slice(0,140)}…`);
}
const cases=[
 ['Open lesson, final exam','How does testosterone relate to aggression?','final','final-aggression'],
 ['Exam-wide, final exam','What are the Big Five personality traits?','final',null],
 ['Exam 3 scope guidance','Is groupthink on the exam?','exam3',null],
 ['Exam 1','What is the difference between random assignment and random sampling?','exam1',null],
 ['Not in the materials','What is the capital of France?','final',null],
 ['Related but not answered','What did Carl Jung say about synchronicity and personality?','final',null]
];
for(const [label,q,e,l] of cases)report(label,q,e,l,await ask(q,e,l));
const repeat=await ask(cases[1][1],'final');console.log(`\n## Cache\nrepeat of Big Five question cached=${!!repeat.cached}`);
const follow=await ask('Why does that matter?','final','final-aggression',recording,[{q:cases[0][1],a:'Testosterone was linked with aggression in prison samples.'}]);
report('Follow-up with history','Why does that matter? '+cases[0][1],'final','final-aggression',follow);
// Fallback: make the primary model fail as if rate-limited, then make both fail.
resetGroqState();
const primaryLimited=async(url,init)=>JSON.parse(init.body).model===GROQ.models[0]?new Response(JSON.stringify({error:{message:'simulated limit'}}),{status:429,headers:{'retry-after':'5'}}):recording(url,init);
const fb=await ask('What is temperament?','final',null,primaryLimited);console.log(`\n## Fallback to ${GROQ.models[1]}\nstatus=${fb.status} model=${fb.model} cites=${JSON.stringify(fb.cited||[])}`);
resetGroqState();
const none=await ask('What is temperament?','final',null,async()=>new Response('{}',{status:429,headers:{'retry-after':'5'}}));
console.log(`\n## Both models limited\nstatus=${none.status} passages=${none.passages?.length} note=${none.note}`);
console.log('\n## Account limits reported by Groq headers\n'+JSON.stringify(limits,null,1));
