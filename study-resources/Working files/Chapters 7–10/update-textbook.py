import json,re
from pathlib import Path
root=Path('/Users/juliangarfield/Documents/Codex/2026-10-18/make-these-changes-to-psych-202/outputs/psych-202-source')
notes=Path('/Users/juliangarfield/Documents/psych-202-study-notes.md').read_text()
chapters=[]
for m in re.finditer(r'^## Chapter (\d+) — ([^\n]+)\n(.*?)(?=^## |\Z)',notes,re.M|re.S):
 n,title,body=m.groups(); link=re.search(r'\[Chapter source\]\(([^)]+)\)',body).group(1)
 sections=[]
 for s in re.finditer(r'^### ([^\n]+)\n(.*?)(?=^### |\Z)',body,re.M|re.S):
  heading,txt=s.groups(); blocks=[]; lines=txt.strip().splitlines(); i=0
  while i<len(lines):
   if not lines[i].strip(): i+=1; continue
   if lines[i].startswith('|'):
    rows=[]
    while i<len(lines) and lines[i].startswith('|'):
     cells=[x.strip() for x in lines[i].strip('|').split('|')]
     if not all(re.fullmatch(r':?-+:?',c) for c in cells): rows.append(cells)
     i+=1
    blocks.append({'type':'table','rows':rows})
   else:
    p=[]
    while i<len(lines) and lines[i].strip() and not lines[i].startswith('|'): p.append(lines[i]); i+=1
    blocks.append({'type':'p','text':' '.join(p)})
  sections.append({'id':f'textbook-{n}-{len(sections)+1}','title':heading,'blocks':blocks})
 chapters.append({'number':n,'title':title,'source':link,'page':{'7':230,'8':276,'9':317,'10':359}[n], 'exam':'Exam 3' if n=='10' else 'Exam 2','sections':sections})
(root/'site/textbook-content.js').write_text('/* Condensed original summaries supplied by the user; reviewed October 20, 2026. */\nglobalThis.TEXTBOOK_CHAPTERS='+json.dumps(chapters,ensure_ascii=False,indent=2)+';\n')
# Keep exam and lecture identities intact. The supplement is a separate reference view.
p=root/'site/index.html'; s=p.read_text().replace('<button data-view="coverage">Course map</button>','<button data-view="textbook">Chapters 7–10</button><button data-view="coverage">Course map</button>'); s=s.replace('<script src="app.js?v=9"></script>','<script src="textbook-content.js?v=1"></script><script src="textbook.js?v=1"></script><script src="app.js?v=10"></script>');s=s.replace('style.css?v=13','style.css?v=14').replace('exam2-study.js?v=14','exam2-study.js?v=15').replace('exam2-review.js?v=11','exam2-review.js?v=12');p.write_text(s)
p=root/'site/app.js';s=p.read_text();s=s.replace("if(view==='contact'){", "if(view==='textbook'){TextbookStudy.render($('#main'),esc);return;}if(view==='contact'){");s=s.replace("'diagrams','contact'].includes(v)","'diagrams','contact','textbook'].includes(v)");s=s.replace("function renderReference(){", "function renderReference(){") # retain the complete Exam 1 reference
# Chapter 10 is available through the existing notes view in Exam 3, without inventing lectures.
s=s.replace("if(selectedExamId!=='exam1'){ExamSpaces.renderEmpty", "if(selectedExamId==='exam3'&&view==='reference'){TextbookStudy.select('10');TextbookStudy.render($('#main'),esc);return;}if(selectedExamId!=='exam1'){ExamSpaces.renderEmpty")
p.write_text(s)
p=root/'site/exam2-study.js';s=p.read_text();s=s.replace('Assigned textbook details are still to be added. Use the review checklist to see what remains.','Condensed Chapters 7–9 textbook summaries and separate original self-checks are available in Chapters 7–10. Use the instructor checklist for exam scope.');s=s.replace('No Exam 2 textbook notes have been supplied yet. The notes below summarize the five supplied slide decks, including Learning I & II. The instructor review checklist is available in Course map.','Chapters 7–9 textbook summaries are now available alongside these lecture notes. Chapter 10 is grouped with Exam 3. <button class="text-btn" data-view="textbook">Open searchable Chapters 7–10</button> The notes below retain the five supplied slide decks.');s=s.replace('The assigned textbook notes are still to be added. Use the checklist below to see the remaining review topics.','Condensed Chapters 7–9 textbook summaries are available in <button class="text-btn" data-view="textbook">Chapters 7–10</button>. Chapter 10 belongs to Exam 3. Use the instructor checklist below for scope; textbook coverage does not establish exam weighting.');s=s.replace('All material on this page belongs to Exam 2.','Lecture lessons and their practice belong to Exam 2. The linked textbook supplement keeps Chapters 7–10 separate.');
# Each existing lecture links to its chapter summary, without duplicating a lesson.
s=s.replace('<h2>Keep these distinctions clear</h2>', '<p class="notice"><button class="text-btn" data-textbook-chapter="${l.unit.startsWith(\'Memory\')?\'9\':l.unit.startsWith(\'Learning\')?\'8\':\'7\'}">Read the related textbook chapter</button> · Condensed supplemental notes</p><h2>Keep these distinctions clear</h2>');p.write_text(s)
p=root/'site/exam2-review.js';s=p.read_text();s=s.replace("covered:'Study material available',partial:'Some detail still needed',pending:'Course material needed'", "covered:'Lecture support available',partial:'Partial lecture support',pending:'Use textbook supplement'");s=s.replace('Coverage labels below describe the material available on this site.', 'Coverage labels below describe links to lecture lessons. Chapter summaries now provide additional textbook support; a reading summary is not a claim that every review detail is covered.');s=s.replace('<p>${esc(t.note)}</p>', '<p>${esc(t.note)}</p><p><button class="text-btn" data-textbook-chapter="${t.chapter}">Open Chapter ${t.chapter} textbook summary</button></p>');s=s.replace('<p>${esc(t.note)}</p>', '<p>${esc(t.note)}</p>');p.write_text(s)
print(json.dumps({'chapters':len(chapters),'sections':sum(len(c['sections']) for c in chapters),'blocks':sum(len(s['blocks']) for c in chapters for s in c['sections'])}))
