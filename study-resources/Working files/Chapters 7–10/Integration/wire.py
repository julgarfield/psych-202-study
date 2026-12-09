from pathlib import Path
root=Path('/Users/juliangarfield/Documents/Codex/2026-10-18/make-these-changes-to-psych-202/outputs/psych-202-source');site=root/'site'
(site/'textbook-integration.js').write_text('''/* Apply textbook additions once, preserving existing indices and historical identities. */
(() => {
 'use strict';
 const data=TEXTBOOK_INTEGRATION;
 const source=chapter=>'Discovering Psychology · Chapter '+chapter+' · condensed notes reviewed October 20, 2026';
 const chapterSource=chapter=>TEXTBOOK_CHAPTERS.find(c=>c.number===chapter).source;
 for(const patch of data.patches){
  const lesson=EXAM2_CONTENT.lessons.find(l=>l.id===patch.id);
  if(!lesson)throw Error('Unknown textbook lesson '+patch.id);
  lesson.body.push(...patch.body);lesson.kind='combined';lesson.chapter=patch.chapter;
  lesson.textbookSource=source(patch.chapter);lesson.textbookUrl=chapterSource(patch.chapter);
  for(const term of patch.terms){if(!lesson.terms.some(t=>t.term.toLocaleLowerCase()===term.term.toLocaleLowerCase()))lesson.terms.push(term);}
  lesson.questions.push(...patch.questions);
 }
 for(const lesson of data.exam2){lesson.textbookSource=lesson.source;lesson.textbookUrl=chapterSource(lesson.chapter);EXAM2_CONTENT.lessons.push(lesson);}
 EXAM2_CONTENT.sources.push({title:'Chapters 7–9 textbook summaries',file:'User-supplied original notes · reviewed October 20, 2026',textbook:true});
 globalThis.EXAM3_CONTENT={lessons:data.exam3,sources:[{title:'Chapter 10 · Thinking, Language, and Intelligence',file:'Discovering Psychology · supplied condensed notes · October 20, 2026',textbook:true}],groups:[],diagrams:[],videos:[]};
 for(const l of EXAM3_CONTENT.lessons){l.textbookSource=l.source;l.textbookUrl=chapterSource('10');}
 // The existing grouping exercise now includes the textbook’s new term families.
 for(const [material,chapter] of [[EXAM2_CONTENT,'7'],[EXAM2_CONTENT,'8'],[EXAM2_CONTENT,'9'],[EXAM3_CONTENT,'10']]){
  const lessons=material.lessons.filter(l=>l.chapter===chapter&&l.examEligible!==false);
  const terms=lessons.flatMap(l=>l.terms.filter(t=>l.kind==='textbook'||data.patches.find(p=>p.id===l.id)?.terms.some(x=>x.term===t.term)));
  const unique=[...new Map(terms.map(t=>[t.term.toLowerCase(),t])).values()];
  if(unique.length)material.groups.push({title:'Chapter '+chapter+' · textbook distinctions',source:source(chapter),items:unique.map(t=>({name:t.term,function:t.definition}))});
 }
})();
''')
# Separate exam event stores use identical validation and the existing Exam 2 namespace unchanged.
p=site/'exam2-store.js';s=p.read_text();s=s.replace('(() => {','function createExamStore(examId) {',1).replace("const prefix='psych202-exam2-v2:';","const prefix='psych202-'+examId+'-v2:';")
s=s.replace("e?.examId==='exam2'","e?.examId===examId").replace("e.target.startsWith('exam2-')","e.target.startsWith(examId+'-')").replace("examId:'exam2'","examId").replace("data.examId!=='exam2'","data.examId!==examId")
s=s.replace('if(globalThis.Exam2Study)Exam2Study.resetSession();',"const study=globalThis[examId==='exam2'?'Exam2Study':'Exam3Study'];if(study)study.resetSession();")
s=s.replace('Invalid Exam 2 progress event',"Invalid exam progress event").replace('Choose an Exam 2 export.','Choose an export for the selected exam.')
s=s.replace('globalThis.Exam2Store={','return {').replace('})();',"}\nglobalThis.Exam2Store=createExamStore('exam2');\nglobalThis.Exam3Store=createExamStore('exam3');")
p.write_text(s)
# Build on the established study interface, preserving old Q and card identities.
p=site/'exam2-study.js';s=p.read_text();s=s.replace("id:l.id+'-q'+i,lessonId:l.id,unit:l.unit,source:l.source", "id:q.id||l.id+'-q'+i,lessonId:l.id,unit:l.unit,source:q.source||l.source,examEligible:l.examEligible!==false,kind:q.kind||'lecture'")
s=s.replace("id:l.id+'-c'+i,lessonId:l.id,unit:l.unit", "id:t.id||l.id+'-c'+i,lessonId:l.id,unit:l.unit,examEligible:l.examEligible!==false")
s=s.replace("search='';", "search='',includeEnrichment=false;")
s=s.replace('<span class="badge">Course lecture</span>', '<span class="badge">${l.kind===\'textbook\'?\'Textbook study\':l.kind===\'combined\'?\'Lecture + textbook\':\'Course lecture\'}</span>${l.examEligible===false?\'<span class="badge warn">Optional · outside Exam 2 scope</span>\':\'\'}')
s=s.replace("${source(l.source)}`", "${source(l.source)}${l.textbookSource&&l.kind!=='textbook'?source(l.textbookSource):''}${l.textbookUrl?`<p class=\"topic-source\"><a href=\"${esc(l.textbookUrl)}\" target=\"_blank\" rel=\"noopener\">Open assigned chapter</a></p>`:''}`",1)
s=s.replace(' Try each question',' Try each question')
s=s.replace('Try each question to unlock the review marker. Reviewed means completed, not mastered.', 'Try each question to unlock the review marker. Earlier review markers are retained; new textbook questions remain available for further practice. Reviewed means completed, not mastered.')
s=s.replace("const buckets=shuffled([...new Set(pool.map(q=>q.unit))]).map(u=>shuffled(pool.filter(q=>q.unit===u)))", "const buckets=shuffled([...new Set(pool.map(q=>q.unit+' / '+q.kind))]).map(u=>shuffled(pool.filter(q=>q.unit+' / '+q.kind===u)))")
s=s.replace("const cs=", "const scopeControl=()=>`<label class=\"textbook-scope\"><input type=\"checkbox\" id=\"includeEnrichment\" ${includeEnrichment?'checked':''}> Include optional motivation enrichment outside Exam 2 scope</label>`;\n  const scopePool=pool=>pool.filter(q=>includeEnrichment||q.examEligible!==false);\n  const cs=")
s=s.replace("const p=progress(),questions=qs();", "const p=progress(),questions=scopePool(qs());")
s=s.replace("shuffled(cs().filter", "shuffled(scopePool(cs()).filter")
s=s.replace('<div id="exam2Card"></div>', '${scopeControl()}<div id="exam2Card"></div>')
s=s.replace("$('#exam2CardTopic').onchange", "$('#includeEnrichment').onchange=e=>{includeEnrichment=e.target.checked;resetDeck();cardsView(root);};$('#exam2CardTopic').onchange")
s=s.replace('Balanced across the available lecture units.', 'Balanced across topics and lecture/textbook sources.')
s=s.replace('<div class="grid"><section class="panel"><h2>10-question practice', '${scopeControl()}<div class="grid"><section class="panel"><h2>10-question practice')
s=s.replace("$('#exam2PracticeTopic').onchange", "$('#includeEnrichment').onchange=e=>{includeEnrichment=e.target.checked;practice(root);};$('#exam2PracticeTopic').onchange")
s=s.replace("let pool=qs().filter", "let pool=scopePool(qs()).filter")
s=s.replace('This bank covers the five supplied Exam 2 slide decks, including Learning I & II. Condensed Chapters 7–9 textbook summaries and separate original self-checks are available in Chapters 7–10. Use the instructor checklist for exam scope.', 'This bank combines the five lecture decks with original questions based on the supplied Chapters 7–9 summaries. Textbook questions also appear in lessons, mixed review, and missed-question practice. Instructor-excluded motivation material is optional and omitted unless you include enrichment.')
s=s.replace('Exam 2 · lecture sources','Exam 2 · lecture + textbook').replace('Emotion & motivation, Memory I & II, and Learning I & II.','Emotion & motivation, Memory I & II, Learning I & II, and mapped textbook additions.')
s=s.replace("s.slides?s.slides+' slides supplied.':'Instructor review sheet supplied.'", "s.slides?s.slides+' slides supplied.':s.textbook?'Condensed textbook summaries integrated.':'Instructor review sheet supplied.'")
s=s.replace('Lecture lessons and their practice belong to Exam 2. The linked textbook supplement keeps Chapters 7–10 separate.', 'Chapters 7–9 textbook explanations and original practice are integrated with the lecture path. Optional enrichment is labeled and excluded from default practice; Chapter 10 remains in Exam 3.')
s=s.replace('Learning I & II are now included.', 'Lecture + textbook study is now integrated.')
s=s.replace('Find the lecture detail.', 'Find the lecture and textbook detail.').replace('The notes below retain the five supplied slide decks.', 'The notes below combine mapped textbook additions with the five supplied slide decks.')
# Empty figure modes still offer useful navigation when a chapter has no supplied images.
s=s.replace('function diagrams(root){const figures=material().diagrams,', 'function diagrams(root){if(!material().diagrams.length){root.innerHTML=\'<h1>No course figures supplied.</h1><p>Use Groups & functions for conceptual comparisons and Practice for original applications.</p><button class="btn" data-view="groups">Study concept groups</button>\';return;}const figures=material().diagrams,')
p.write_text(s)
# Chapter 10 reuses the same study interactions, with independent content and state.
s3=s.replace('EXAM2_CONTENT','EXAM3_CONTENT').replace('Exam2','Exam3').replace('exam2','exam3').replace('Exam 2','Exam 3').replace('EXAM 02','EXAM 03')
s3=s3.replace("const scopeControl=()=>`<label", "const scopeControl=()=>`<label")
start=s3.index('  const scopeControl=');end=s3.index('\n  const scopePool=',start);s3=s3[:start]+"  const scopeControl=()=>'';"+s3[end:]
s3=s3.replace("$('#includeEnrichment').onchange=e=>{includeEnrichment=e.target.checked;resetDeck();cardsView(root);};",'').replace("$('#includeEnrichment').onchange=e=>{includeEnrichment=e.target.checked;practice(root);};",'')
s3=s3.replace("l.unit.startsWith('Memory')?'9':l.unit.startsWith('Learning')?'8':'7'", "'10'")
s3=s3.replace('Emotion & motivation, Memory I & II, Learning I & II, and mapped textbook additions.','Thinking, language, intelligence, and creativity from Chapter 10.')
s3=s3.replace('Exam 3 · lecture + textbook','Exam 3 · Chapter 10 textbook')
s3=s3.replace('This bank combines the five lecture decks with original questions based on the supplied Chapters 7–9 summaries. Textbook questions also appear in lessons, mixed review, and missed-question practice. Instructor-excluded motivation material is optional and omitted unless you include enrichment.', 'This bank uses original questions based on the supplied Chapter 10 summaries. Questions appear in Learn, mixed review, and missed-question practice. Lecture decks and instructor weighting for Exam 3 have not been supplied.')
s3=s3.replace("Exam3Review.render(root.querySelector('#exam3ReviewAgenda'),esc);",'')
s3=s3.replace('Chapters 7–9 textbook explanations and original practice are integrated with the lecture path. Optional enrichment is labeled and excluded from default practice; Chapter 10 remains in Exam 3.', 'Chapter 10 textbook study is integrated into Learn, flashcards, groups, and original practice. No Exam 3 lecture decks or exam blueprint have been supplied.')
s3=s3.replace('<strong>Lecture + textbook study is now integrated.</strong> Condensed Chapters 7–9 textbook summaries are available in', '<strong>Chapter 10 study is integrated.</strong> The complete supplied summaries remain searchable in')
s3=s3.replace('Chapter 10 belongs to Exam 3. Use the instructor checklist below for scope; textbook coverage does not establish exam weighting.', 'Chapter 10 is kept separate from Exam 2. Textbook coverage does not establish exam weighting.')
s3=s3.replace('Chapters 7–9 textbook summaries are now available alongside these lecture notes. Chapter 10 is grouped with Exam 3.', 'Chapter 10 summaries are integrated into the lessons below. No Exam 3 lecture decks have been supplied.').replace('The notes below combine mapped textbook additions with the five supplied slide decks.', 'The notes below cover the supplied Chapter 10 textbook material.')
a=s3.index('  function labs(root){');b=s3.index('\n  function reference(root)',a)
s3=s3[:a]+'''  function labs(root){root.innerHTML='<p class="eyebrow">EXAM 03 / COMPARE PROCESSES</p><h1>Generate, then choose.</h1><section class="panel"><h2>Try a creativity sequence</h2><p>List several possible uses for a cardboard tube. Then choose one using a constraint such as cost, safety, or usefulness.</p><details><summary>Explain the two processes</summary><p>Generating varied possibilities is divergent thinking. Narrowing to a workable solution is convergent thinking. They can complement each other within one task.</p></details></section>';}
'''+s3[b:]
(site/'exam3-study.js').write_text(s3)
# Register new content before study code; shared stores exist before sync initializes.
p=site/'index.html';s=p.read_text();s=s.replace('<script src="textbook-content.js?v=1"></script>','')
s=s.replace('<script src="exam2-store.js?v=8"></script>', '<script src="textbook-content.js?v=1"></script><script src="textbook-integration-data.js?v=1"></script><script src="textbook-integration.js?v=1"></script><script src="exam2-store.js?v=9"></script>')
s=s.replace('<script src="exam-spaces.js?v=15"></script>', '<script src="exam3-study.js?v=1"></script><script src="exam-spaces.js?v=16"></script>')
s=s.replace('exam2-study.js?v=15','exam2-study.js?v=16').replace('app.js?v=10','app.js?v=11').replace('sync.js?v=10','sync.js?v=11');p.write_text(s)
p=site/'exam-spaces.js';s=p.read_text().replace("material:emptyMaterial()},\n    {id:'final'", "material:globalThis.EXAM3_CONTENT},\n    {id:'final'").replace('Chapter 10 textbook summary · Lecture lessons not yet added','Chapter 10 · Thinking, language & intelligence');p.write_text(s)
# Route all active study actions to the correct exam interface and store.
p=site/'app.js';s=p.read_text();s=s.replace("let selectedExamId=ExamSpaces.initial();", "let selectedExamId=ExamSpaces.initial();\nconst chapterStudy=()=>selectedExamId==='exam2'?Exam2Study:selectedExamId==='exam3'?Exam3Study:null;\nconst chapterStore=()=>selectedExamId==='exam2'?Exam2Store:selectedExamId==='exam3'?Exam3Store:null;")
s=s.replace("if(selectedExamId==='exam2'){Exam2Study.updateProgress();return;}", "if(chapterStudy()){chapterStudy().updateProgress();return;}")
s=s.replace("if(selectedExamId==='exam2'){Exam2Study.sidebar();return;}", "if(chapterStudy()){chapterStudy().sidebar();return;}")
s=s.replace("if(selectedExamId==='exam2'){Exam2Study.render($('#main'),view);return;}", "if(chapterStudy()){chapterStudy().render($('#main'),view);return;}")
s=s.replace("if(selectedExamId==='exam3'&&view==='reference'){TextbookStudy.select('10');TextbookStudy.render($('#main'),esc);return;}",'')
s=s.replace("if(selectedExamId==='exam2'){Exam2Study.resume();return;}", "if(chapterStudy()){chapterStudy().resume();return;}")
s=s.replace("if(selectedExamId==='exam2'){downloadJSON(Exam2Store.exportFile(),'psych-202-exam2-progress.json');return;}", "if(chapterStore()){downloadJSON(chapterStore().exportFile(),'psych-202-'+selectedExamId+'-progress.json');return;}")
s=s.replace("if(selectedExamId==='exam2'){Exam2Store.importFile(data);Exam2Study.resetSession();render();if(typeof requestSync==='function')requestSync();toast('Exam 2 progress merged.');return;}", "if(chapterStore()){chapterStore().importFile(data);chapterStudy().resetSession();render();if(typeof requestSync==='function')requestSync();toast(ExamSpaces.get(selectedExamId).label+' progress merged.');return;}")
s=s.replace("execute:()=>selectedExamId==='exam2'?Exam2Study.metrics():", "execute:()=>chapterStudy()?chapterStudy().metrics():")
p.write_text(s)
# Include Exam 3 in the existing account event transport without changing Exam 1 or 2 namespaces.
p=site/'sync.js';s=p.read_text();s=s.replace("let syncUser=null", "const chapterStores=()=>[globalThis.Exam2Store,globalThis.Exam3Store].filter(Boolean);\nlet syncUser=null")
s=s.replace("if(globalThis.Exam2Store)Exam2Store.adopt(next?.id||null);", "chapterStores().forEach(store=>store.adopt(next?.id||null));")
s=s.replace("oldExam2=globalThis.Exam2Store?StudyProgress.canonical(Exam2Store.state()):''", "oldChapters=chapterStores().map(store=>StudyProgress.canonical(store.state())).join('|')")
s=s.replace("if(globalThis.Exam2Store)Exam2Store.merge(cloud.map(row=>row.payload));", "chapterStores().forEach(store=>store.merge(cloud.map(row=>row.payload)));")
s=s.replace("...(globalThis.Exam2Store?Exam2Store.events():[])", "...chapterStores().flatMap(store=>store.events())")
s=s.replace("(globalThis.Exam2Store&&oldExam2!==StudyProgress.canonical(Exam2Store.state()))", "oldChapters!==chapterStores().map(store=>StudyProgress.canonical(store.state())).join('|')")
s=s.replace("if(globalThis.Exam2Store&&Exam2Store.onStorage(e.key)){if(selectedExamId==='exam2')render();", "if(chapterStores().some(store=>store.onStorage(e.key))){if(['exam2','exam3'].includes(selectedExamId))render();")
p.write_text(s)
print('Wired content, lesson/practice/cards UI, Exam 3 storage, imports and account transport')
