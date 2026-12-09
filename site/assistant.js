/* Ask Study Lab: a toggleable sidebar that answers from this site's own study notes.
 * The Worker checks approved membership and does the retrieval; this file only renders.
 * Model answers need the visitor's own ChatGPT plan and stay off until OpenAI allows it here. */
(()=>{
 'use strict';
 if(document.documentElement.dataset.offline==='true'||location.protocol==='file:'||!globalThis.StudyNav)return;
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const KIND={notes:'Lesson notes',textbook:'Textbook summary',terms:'Key terms'};
 const launcher=Object.assign(document.createElement('button'),{type:'button',id:'askLauncher',className:'ask-launcher',textContent:'Ask Study Lab'});
 launcher.setAttribute('aria-controls','askPanel');launcher.setAttribute('aria-expanded','false');
 const panel=document.createElement('aside');panel.id='askPanel';panel.className='ask-panel';panel.hidden=true;panel.setAttribute('aria-labelledby','askTitle');
 panel.innerHTML=`<div class="ask-head"><div><p class="eyebrow">Ask Study Lab</p><h2 id="askTitle">Ask about your notes</h2></div><button type="button" class="ask-close" aria-label="Close Ask Study Lab">×</button></div>
 <p class="ask-context" id="askContext"></p>
 <div class="ask-log" id="askLog" aria-live="polite"></div>
 <form class="ask-form" id="askForm"><label for="askInput" class="ask-label">Your question</label><textarea id="askInput" rows="3" maxlength="600" placeholder="e.g. What’s the difference between instrumental and relational aggression?" required></textarea><div class="ask-row"><span class="subtle" id="askCount">0 / 600</span><button class="btn" type="submit" id="askSend">Ask</button></div></form>
 <p class="ask-plan subtle" id="askPlan">Answers come from this site’s lesson notes, textbook summaries and instructor scope notes. Your question and the matching passages go to Study Lab’s server, not to an AI model.</p>`;
 document.body.append(launcher,panel);
 const $=s=>panel.querySelector(s),log=$('#askLog'),input=$('#askInput'),form=$('#askForm'),send=$('#askSend');
 let returnFocus=null,busy=false;

 const context=()=>StudyNav.current();
 function showContext(){const c=context();$('#askContext').textContent=c.lessonId?`Starting with the lesson you have open, then the rest of ${c.examLabel}.`:`Searching ${c.examLabel}. Open a lesson to search it first.`;}
 function open(){returnFocus=document.activeElement;panel.hidden=false;launcher.setAttribute('aria-expanded','true');document.documentElement.classList.add('ask-open');showContext();input.focus();}
 function close(){panel.hidden=true;launcher.setAttribute('aria-expanded','false');document.documentElement.classList.remove('ask-open');(returnFocus&&document.contains(returnFocus)?returnFocus:launcher).focus();}
 launcher.onclick=()=>panel.hidden?open():close();
 $('.ask-close').onclick=close;
 panel.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();close();}e.stopPropagation();});
 input.addEventListener('input',()=>{$('#askCount').textContent=input.value.length+' / 600';});
 input.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();form.requestSubmit();}});

 const href=c=>'#lesson='+encodeURIComponent(c.examId)+'/'+encodeURIComponent(c.lessonId);
 function citeLinks(list){return list.length?`<p class="ask-sources-label">Lessons used</p><ul class="ask-cites">${list.map(c=>`<li><a href="${href(c)}" data-cite-exam="${esc(c.examId)}" data-cite-lesson="${esc(c.lessonId)}" data-cite-view="${esc(c.view)}">${esc(c.title)}</a> <span class="subtle">${esc(c.unit)}</span></li>`).join('')}</ul>`:'';}
 function bubble(cls,html){const d=document.createElement('div');d.className='ask-msg '+cls;d.innerHTML=html;log.append(d);d.scrollIntoView({block:'nearest'});return d;}
 function render(r,el){
  if(r.status==='not_covered'){el.innerHTML='<p><strong>Your study materials don’t cover this.</strong> Nothing in the lessons, textbook summaries or scope notes for this exam matches it. Try other key terms, or check whether it’s on the review sheet.</p>';return;}
  const passages=r.passages.map(p=>{const n=r.citations.findIndex(c=>c.lessonId===p.lessonId);return `<blockquote class="ask-passage"><p>${esc(p.text)}</p><footer><a href="${href(r.citations[n])}" data-cite-exam="${esc(r.citations[n].examId)}" data-cite-lesson="${esc(p.lessonId)}" data-cite-view="${esc(r.citations[n].view)}">${esc(p.title)}</a> · ${esc(KIND[p.kind]||p.kind)}${p.current?' · open lesson':''}</footer></blockquote>`;}).join('');
  el.innerHTML=(r.answer?`<div class="ask-answer">${esc(r.answer).replace(/\n/g,'<br>')}</div>`:`<p class="ask-note">${esc(r.plan?.message||'Here are the passages from your study notes that match.')}</p>`)+passages+(r.scope?`<details class="ask-scope"><summary>Instructor scope for this exam</summary><p>${esc(r.scope)}</p></details>`:'')+citeLinks(r.citations);
 }
 form.onsubmit=async e=>{
  e.preventDefault();const question=input.value.trim();if(!question||busy)return;
  const c=context();busy=true;send.disabled=true;showContext();
  bubble('ask-q','<p>'+esc(question)+'</p>');input.value='';$('#askCount').textContent='0 / 600';
  const reply=bubble('ask-a','<p class="subtle">Searching your notes…</p>');
  try{
   const r=await fetch('/api/assistant/ask',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question,examId:c.examId,lessonId:c.lessonId}),cache:'no-store'});
   let data={};try{data=await r.json();}catch{}
   if(!r.ok){reply.innerHTML='<p>'+esc(data.error||'Ask Study Lab is unavailable right now. Your studying and progress aren’t affected.')+'</p>';if(r.status===403)reply.classList.add('ask-error');}
   else render(data,reply);
  }catch{reply.innerHTML='<p>Couldn’t reach Study Lab. Check your connection and try again. Your studying and progress aren’t affected.</p>';}
  finally{busy=false;send.disabled=false;}
 };
 function go(examId,lessonId,mode){if(!StudyNav.open(examId,lessonId,mode))return;showContext();if(matchMedia('(max-width:720px)').matches)close();}
 panel.addEventListener('click',e=>{const a=e.target.closest('a[data-cite-lesson]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;e.preventDefault();go(a.dataset.citeExam,a.dataset.citeLesson,a.dataset.citeView);});
 // Cited links also work when opened in a new tab or shared.
 function fromHash(){const m=/^#lesson=([^/]+)\/(.+)$/.exec(location.hash);if(!m)return;const examId=decodeURIComponent(m[1]),id=decodeURIComponent(m[2]);history.replaceState(null,'',location.pathname+location.search);StudyNav.open(examId,id,id==='reference'?'reference':'learn');}
 window.addEventListener('hashchange',fromHash);fromHash();
 // Keep the context line current as the student moves between lessons with the sidebar open.
 document.addEventListener('click',()=>{if(!panel.hidden)setTimeout(showContext,0);});
 document.getElementById('examSelector')?.addEventListener('change',()=>{if(!panel.hidden)setTimeout(showContext,0);});
 globalThis.AskStudyLab={open,close};
})();
