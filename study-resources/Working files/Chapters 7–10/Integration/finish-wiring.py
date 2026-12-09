from pathlib import Path
r=Path('/Users/juliangarfield/Documents/Codex/2026-10-18/make-these-changes-to-psych-202/outputs/psych-202-source');s=r/'site'
p=s/'textbook-integration.js';t=p.read_text();idx=t.index(' // The existing grouping')
t=t[:idx]+''' const reviewLinks={
 '7-text-1':['emotion-models'],'7-text-2':['textbook-emotion-biology'],'7-text-3':['textbook-emotion-biology'],
 '9-lecture-16':['memory-working-model'],'9-lecture-20':['memory2-emotion'],'9-lecture-29':['memory2-improvement'],
 '9-text-1':['memory2-reconstruction'],'9-text-2':['memory2-reconstruction'],'9-text-3':['memory2-decay-savings'],'9-text-4':['memory2-cortex-alzheimers'],
 '8-text-2':['learning1-conditioning-types'],'8-text-3':['learning1-conditioning-types'],'8-text-4':['learning1-acquisition-extinction'],
 '8-text-5':['learning1-acquisition-extinction'],'8-text-6':['learning1-aversions-triggers'],'8-text-7':['learning1-counterconditioning'],
 '8-text-8':['textbook-latent-learning'],'8-text-9':['textbook-latent-learning'],'8-text-10':['learning2-observation']
 };
 for(const [key,ids] of Object.entries(reviewLinks)){
  const topic=EXAM2_CONTENT.review.topics.find(t=>t.id==='exam2-review-'+key);
  topic.lessonIds=[...new Set([...topic.lessonIds,...ids.map(id=>'exam2-'+id)])];
  topic.status='covered';topic.note='The linked Learn lessons now integrate the supplied textbook explanations and original application practice. Condensed summaries do not replace every assigned-reader detail.';
 }
 const partial=EXAM2_CONTENT.review.topics.find(t=>t.id==='exam2-review-8-text-1');
 partial.lessonIds=['exam2-learning1-conditioning-types'];partial.status='partial';partial.note='Reflexes and instincts are explained in the linked lesson. Imprinting is named by the review sheet but not explained in the supplied summaries; revisit the assigned reader for that part.';
''' +t[idx:];p.write_text(t)
p=s/'exam2-review.js';t=p.read_text().replace("covered:'Lecture support available',partial:'Partial lecture support',pending:'Use textbook supplement'", "covered:'Study support available',partial:'Some detail still needed',pending:'Revisit assigned source'").replace('Coverage labels below describe links to lecture lessons. Chapter summaries now provide additional textbook support;', 'Coverage labels below describe linked lecture and textbook study lessons;').replace('a reading summary is not a claim that every review detail is covered.', 'condensed notes are not a claim that every assigned detail is covered.');p.write_text(t)
for n in ['2','3']:
 p=s/f'exam{n}-study.js';t=p.read_text().replace("toast('No missed questions in that topic yet.');", "toast(mode==='missed'?'No missed questions in that topic yet.':'No questions in this topic under the current scope. Include optional enrichment to practice it.');")
 # Attribute mixed lecture/textbook references precisely in searchable notes.
 t=t.replace("${source(l.source)}<button class=\"text-btn\"", "${source(l.source)}${l.textbookSource&&l.kind!=='textbook'?source(l.textbookSource):''}<button class=\"text-btn\"")
 if n=='3':t=t.replace('Balanced across topics and lecture/textbook sources.', 'Balanced across the available Chapter 10 topics.').replace('Assigned clips from these slides','Assigned clips').replace('The slides link these clips; their transcripts were not supplied. After watching, connect your observations to the slide concept.', 'No assigned clip material has been supplied for Exam 3.')
 p.write_text(t)
p=s/'index.html';t=p.read_text().replace('exam2-review.js?v=12','exam2-review.js?v=13');p.write_text(t)
# Styling follows the existing controls and keyboard focus rules.
p=s/'style.css';p.write_text(p.read_text()+'\n.textbook-scope{display:flex;align-items:center;gap:10px;margin:1rem 0 1.6rem;font-weight:500}.textbook-scope input{width:18px;height:18px;flex:none}\n')
