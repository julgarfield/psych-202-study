// Builds the Ask Study Lab retrieval corpus from the same study scripts the site loads.
// The corpus is embedded in the Worker and is never served as a file.
import fs from 'node:fs';import path from 'node:path';import vm from 'node:vm';import crypto from 'node:crypto';

const SKIP=new Set(['progress.js','storage.js','exam2-store.js','exam2-review.js','exam2-study.js','contact.js']);
const MAX=900;
const clean=s=>String(s??'').replace(/\s+/g,' ').trim();
const clip=s=>s.length>MAX?s.slice(0,MAX-1).replace(/\s+\S*$/,'')+'…':s;

export function loadMaterials(siteDir){
 const html=fs.readFileSync(path.join(siteDir,'index.html'),'utf8');
 const srcs=[...html.matchAll(/<script src="([^"?]+)/g)].map(m=>m[1]);
 const stop=srcs.indexOf('exam3-study.js');if(stop<0)throw Error('exam3-study.js not found in index.html');
 const ctx={console:{log(){},warn(){},error(){}}};ctx.globalThis=ctx;ctx.window=ctx;vm.createContext(ctx);
 for(const s of srcs.slice(0,stop)){if(SKIP.has(s)||s.startsWith('assets/'))continue;vm.runInContext(fs.readFileSync(path.join(siteDir,s),'utf8'),ctx,{filename:s});}
 return {exam1:vm.runInContext('typeof CONTENT!=="undefined"?CONTENT:null',ctx),exam2:ctx.EXAM2_CONTENT,exam3:ctx.EXAM3_CONTENT,final:ctx.EXAM4_CONTENT};
}

export function buildCorpus(siteDir){
 const materials=loadMaterials(siteDir),lessons=[],chunks=[],scope={};
 const add=(examId,lessonId,kind,text)=>{text=clean(text);if(text.length>=20)chunks.push({examId,lessonId,kind,text:clip(text)});};
 for(const [examId,m] of Object.entries(materials)){
  if(!m?.lessons?.length)throw Error('No lessons for '+examId);
  for(const l of m.lessons){
   lessons.push({examId,id:l.id,title:clean(l.title),unit:clean(l.unit),source:clean(l.source).slice(0,240)});
   for(const p of l.body||[])add(examId,l.id,'notes',p);
   for(const p of l.textbookNotes?.body||[])add(examId,l.id,'textbook',p);
   for(const extra of [l.examNote,l.background].flat())if(typeof extra==='string')add(examId,l.id,'notes',extra);
   const terms=(l.terms||[]).map(t=>clean(t.term)+': '+clean(t.definition));
   for(let i=0;i<terms.length;i+=4)add(examId,l.id,'terms',terms.slice(i,i+4).join(' · '));
  }
  // Instructor scope guidance travels with every answer for that exam.
  scope[examId]=[m.scope,m.coverageNote,m.transcriptScope].filter(s=>typeof s==='string').map(clean).join(' ').slice(0,1200);
 }
 const ch1=materials.exam1.textbook?.chapters||[];
 for(const c of ch1)for(const s of c.sections||[]){
  const text=clean(s.text);for(let i=0;i<text.length;i+=MAX)add('exam1','reference','textbook',(i?'':clean(s.title)+'. ')+text.slice(i,i+MAX));
 }
 if(ch1.length)lessons.push({examId:'exam1',id:'reference',title:'Assigned textbook notes',unit:'Textbook',source:clean(materials.exam1.textbook.title).slice(0,240),view:'reference'});
 const version=crypto.createHash('sha256').update(JSON.stringify(chunks)).digest('hex').slice(0,16);
 return {version,lessons,chunks,scope};
}

if(import.meta.url===`file://${process.argv[1]}`){
 const c=buildCorpus(path.resolve(import.meta.dirname,'../site'));
 const by={};for(const ch of c.chunks)by[ch.examId]=(by[ch.examId]||0)+1;
 console.log(JSON.stringify({lessons:c.lessons.length,chunks:by,bytes:Buffer.byteLength(JSON.stringify(c))}));
}
