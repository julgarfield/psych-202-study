import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
import {makeApp,retrieve,modelInput,PLAN,rateLimited} from '../worker/index.js';
import {buildCorpus} from '../scripts/assistant-corpus.mjs';

const corpus=buildCorpus(new URL('../site',import.meta.url).pathname);
const app=(state='approved',enforced=true,calls=[])=>makeApp({assets:{},corpus,gateway:async(_env,actor,op)=>{calls.push({actor,op});return {state,role:'member',enforced};}});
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

test('approved members get cited notes; no model is called and no key is involved',async()=>{
 const calls=[],r=await app('approved',true,calls).fetch(ask({question:'What is the Big Five?',examId:'final',lessonId:null}));
 assert.equal(r.status,200);const body=await r.json();
 assert.equal(body.status,'notes');assert.equal(body.plan.state,'unavailable');assert(body.citations.length>0);assert(!('answer' in body));
 assert.deepEqual(calls.map(c=>c.op),['status']);
 assert.equal(r.headers.get('Cache-Control'),'private, no-store, max-age=0');
 const src=fs.readFileSync(new URL('../worker/index.js',import.meta.url),'utf8');
 assert(!/OPENAI_API_KEY|api\.openai\.com|sk-[A-Za-z0-9]/.test(src),'no shared key or direct model endpoint in the Worker');
 assert.equal(PLAN.state,'unavailable');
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

test('prepared model input carries only the question, excerpts and scope, with store off',()=>{
 const r=retrieve(corpus,{question:'testosterone aggression',examId:'final',lessonId:'final-aggression'});const m=modelInput('testosterone aggression',r);
 assert.equal(m.store,false);assert.equal(m.stream,true);assert(m.instructions.includes('do not cover'));
 assert(m.input[0].content.includes('[1]'));assert(m.input[0].content.includes('Question: testosterone aggression'));
 assert(!JSON.stringify(m).includes('student-'));
});
