/* Ask Study Lab: a toggleable sidebar that answers from this site's own study notes.
 * The Worker checks approved membership, retrieves passages and asks Groq's free models; this file only renders.
 * When AI answers are unavailable the Worker returns the matching passages instead. */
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
 <p class="ask-plan subtle" id="askPlan">Answers come from this site’s lesson notes, textbook summaries and instructor scope notes. To write an answer, your question and matching course excerpts are sent to Groq, a third-party AI service. Your name and email are never sent. Don’t include personal information in questions. If AI answers are unavailable, you’ll see the matching passages instead.</p>`;
 document.body.append(launcher,panel);
 const $=s=>panel.querySelector(s),log=$('#askLog'),input=$('#askInput'),form=$('#askForm'),send=$('#askSend');
 let returnFocus=null,busy=false,turns=[];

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
 function citeLinks(list,label='Lessons used'){return list.length?`<p class="ask-sources-label">${label}</p><ul class="ask-cites">${list.map(c=>`<li><a href="${href(c)}" data-cite-exam="${esc(c.examId)}" data-cite-lesson="${esc(c.lessonId)}" data-cite-view="${esc(c.view)}">${esc(c.title)}</a> <span class="subtle">${esc(c.unit)}</span></li>`).join('')}</ul>`:'';}
 function bubble(cls,html){const d=document.createElement('div');d.className='ask-msg '+cls;d.innerHTML=html;log.append(d);d.scrollIntoView({block:'nearest'});return d;}
 const cite=(c,label)=>`<a href="${href(c)}" data-cite-exam="${esc(c.examId)}" data-cite-lesson="${esc(c.lessonId)}" data-cite-view="${esc(c.view)}">${label}</a>`;
 function passagesHTML(r){return r.passages.map((p,i)=>{const c=r.citations.find(c=>c.lessonId===p.lessonId)||{examId:p.examId,lessonId:p.lessonId,view:'learn'};return `<blockquote class="ask-passage" id="askP${i+1}"><p>${esc(p.text)}</p><footer>[${i+1}] ${cite(c,esc(p.title))} · ${esc(KIND[p.kind]||p.kind)}${p.current?' · open lesson':''}</footer></blockquote>`;}).join('');}
 // [n] markers become links to the lesson that excerpt n came from.
 // Escapes first, then renders the little Markdown the model uses: **bold**, *italic* and "-"/"*"/"1." lists.
 function answerHTML(r){const byN=n=>{const p=r.passages[n-1];return p&&{examId:p.examId,lessonId:p.lessonId,view:(r.citations.find(c=>c.lessonId===p.lessonId)||{}).view||'learn'};};
  const inline=t=>t.replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/(^|[\s(])\*(?!\s)(.+?)\*(?=[\s.,;:)]|$)/g,'$1<em>$2</em>').replace(/\[(\d+(?:, \d+)*)\]/g,(m,list)=>'['+list.split(', ').map(n=>{const c=byN(+n);return c?cite(c,n):n;}).join(', ')+']');
  const out=[];let list=null;
  for(const line of esc(r.answer).split('\n')){const item=/^\s*(?:[-*•]|\d+[.)])\s+(.*)$/.exec(line);
   if(item){const tag=/^\s*\d/.test(line)?'ol':'ul';if(!list||list.tag!==tag){list={tag,items:[]};out.push(list);}list.items.push(inline(item[1]));continue;}
   list=null;if(line.trim())out.push('<p>'+inline(line)+'</p>');}
  return out.map(b=>typeof b==='string'?b:`<${b.tag}>${b.items.map(i=>'<li>'+i+'</li>').join('')}</${b.tag}>`).join('');}
 function render(r,el){
  if(r.status==='not_covered'){el.innerHTML='<p>'+(r.hint==='vague'?'<strong>Which topic do you mean?</strong> ':'<strong>Your study materials don’t cover this.</strong> ')+(r.answer?esc(r.answer):r.hint==='vague'?'That question doesn’t say which topic it means. Name the topic, or open the lesson you mean and ask again.':'Nothing in the lessons, textbook summaries or scope notes for this exam matches it. Try other key terms, or check whether it’s on the review sheet.')+'</p>'+(r.passages?.length?`<p class="ask-sources-label">Closest passages in your notes</p>${passagesHTML(r)}`:'');return;}
  if(r.status==='answered'){
   el.innerHTML=`<div class="ask-answer">${answerHTML(r)}</div>`+(r.citedOnly?'':'<p class="ask-note">This answer didn’t cite specific excerpts. Check it against the lessons below.</p>')+citeLinks(r.citations,r.citedOnly?'Lessons cited':'Lessons searched')+`<details class="ask-more"><summary>Show the passages used</summary>${passagesHTML(r)}${r.scope?`<p class="subtle"><b>Instructor scope:</b> ${esc(r.scope)}</p>`:''}</details><p class="ask-model subtle">AI answer from course excerpts · Groq ${esc(String(r.model||'').replace('openai/',''))}${r.cached?' · saved answer':''}</p>`;
   return;
  }
  el.innerHTML=`<p class="ask-note">${esc(r.note||'Here are the passages from your study notes that match.')}</p>`+passagesHTML(r)+(r.scope?`<details class="ask-scope"><summary>Instructor scope for this exam</summary><p>${esc(r.scope)}</p></details>`:'')+citeLinks(r.citations);
 }
 form.onsubmit=async e=>{
  e.preventDefault();const question=input.value.trim();if(!question||busy)return;
  const c=context();busy=true;send.disabled=true;showContext();
  bubble('ask-q','<p>'+esc(question)+'</p>');input.value='';$('#askCount').textContent='0 / 600';
  const reply=bubble('ask-a','<p class="subtle">Searching your notes…</p>');
  try{
   const r=await fetch('/api/assistant/ask',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question,examId:c.examId,lessonId:c.lessonId,history:turns.filter(t=>t.examId===c.examId).slice(-2).map(({q,a})=>({q,a}))}),cache:'no-store'});
   let data={};try{data=await r.json();}catch{}
   if(!r.ok){reply.innerHTML='<p>'+esc(data.error||'Ask Study Lab is unavailable right now. Your studying and progress aren’t affected.')+'</p>';if(r.status===403)reply.classList.add('ask-error');}
   else{render(data,reply);if(data.status==='answered')turns=[...turns,{q:question,a:data.answer,examId:c.examId}].slice(-4);}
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
