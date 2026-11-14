/* Shared interface features for every exam space: theme switch, the section track in the progress strip,
 * and keyboard shortcuts. Loaded after app.js; it only reads the page and clicks controls that already exist,
 * so progress rules stay in each exam's own module. */
(() => {
  'use strict';
  const $=s=>document.querySelector(s),root=document.documentElement;

  /* ── Theme ── */
  const themeKey='psych202-theme',toggle=$('#themeToggle');
  const label=()=>{if(toggle)toggle.setAttribute('aria-label',root.dataset.theme==='dark'?'Switch to light theme':'Switch to dark theme');};
  if(!root.dataset.theme)root.dataset.theme='light';
  label();
  if(toggle)toggle.onclick=()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem(themeKey,root.dataset.theme);}catch{}label();};
  try{matchMedia('(prefers-color-scheme: dark)').addEventListener('change',e=>{if(!localStorage.getItem(themeKey)){root.dataset.theme=e.matches?'dark':'light';label();}});}catch{}

  /* ── Section track: one mark per section, filled when reviewed ── */
  const bar=$('#progress');
  if(bar){
    const track=document.createElement('div');track.id='marks';track.className='marks';track.setAttribute('aria-hidden','true');bar.after(track);
    const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    const draw=()=>{
      let html='';
      const exam3=root.dataset.exam==='exam3'&&globalThis.Exam3Study?.lessonStatus;
      if(exam3){let unit=null;html=Exam3Study.lessonStatus().map(s=>{const gap=unit&&s.unit!==unit?'<span class="gap"></span>':'';unit=s.unit;return gap+`<button class="m${s.done?' done':''}" tabindex="-1" data-section="${esc(s.id)}" title="${esc(s.title)}${s.done?' (reviewed)':''}"></button>`;}).join('');}
      else{const max=Math.round(+bar.max)||0,value=Math.round(+bar.value)||0;if(max>1&&max<=80)html=Array.from({length:max},(_,i)=>`<span class="m${i<value?' done':''}"></span>`).join('');}
      if(track.innerHTML!==html)track.innerHTML=html;
    };
    track.onclick=e=>{const id=e.target.closest('[data-section]')?.dataset.section;if(id)Exam3Study.openLesson(id);};
    let queued=false;const later=()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;draw();});};
    new MutationObserver(later).observe(bar,{attributes:true});
    const text=$('#progressLabel');if(text)new MutationObserver(later).observe(text,{childList:true,characterData:true,subtree:true});
    draw();
  }

  /* ── Keyboard shortcuts ── */
  let dialog;
  function showKeys(){
    if(!dialog){dialog=document.createElement('dialog');dialog.className='keys-dialog';dialog.setAttribute('aria-labelledby','keysTitle');
      dialog.innerHTML=`<h2 id="keysTitle">Keyboard shortcuts</h2><dl>
<dt><kbd>A</kbd> <kbd>B</kbd> <kbd>C</kbd> <kbd>D</kbd></dt><dd>Choose an answer (or <kbd>1</kbd>–<kbd>4</kbd>)</dd>
<dt><kbd>→</kbd> or <kbd>N</kbd></dt><dd>Next question in a practice session</dd>
<dt><kbd>←</kbd> or <kbd>P</kbd></dt><dd>Previous question</dd>
<dt><kbd>Space</kbd></dt><dd>Reveal a flashcard; press again for “Know it”</dd>
<dt><kbd>1</kbd> / <kbd>2</kbd></dt><dd>Flashcard revealed: Again / Know it</dd>
<dt><kbd>/</kbd></dt><dd>Search the notes</dd>
<dt><kbd>?</kbd></dt><dd>Show this list</dd></dl>
<p class="subtle">Shortcuts pause while you type in a field.</p><form method="dialog"><button class="btn">Close</button></form>`;
      document.body.append(dialog);}
    if(!dialog.open)dialog.showModal();
  }
  const keysButton=$('#keysButton');if(keysButton)keysButton.onclick=showKeys;

  const main=()=>$('#main');
  const click=sel=>{const b=main().querySelector(sel);if(b&&!b.disabled){b.click();return true;}return false;};
  /* The question a letter key answers: the first one that still accepts an answer and has not scrolled above the viewport. */
  function openQuestion(){
    const open=[...main().querySelectorAll('.question')].filter(q=>q.querySelector('.choice:not(:disabled)'));
    return open.find(q=>q.getBoundingClientRect().bottom>90)||open[0];
  }
  document.addEventListener('keydown',e=>{
    if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.altKey||e.repeat)return;
    const t=e.target instanceof Element?e.target:document.body;
    if(t.closest('input,textarea,select,[contenteditable="true"],dialog')){if(e.key==='Escape'&&t.matches('input[type="search"]'))t.blur();return;}
    const k=e.key.length===1?e.key.toLowerCase():e.key,done=()=>e.preventDefault();
    if(e.key==='?'){done();showKeys();return;}
    if(k==='/'){done();if(typeof setView==='function')setView('reference');main().querySelector('input[type="search"]')?.focus();return;}
    if(main().querySelector('.stroop-choices'))return;
    const onControl=t.closest('button,a,summary');
    const flip='#exam3Flip,#exam2Flip,#flipCard',again='#exam3Again,#exam2Again,#againCard',know='#exam3Know,#exam2Know,#knowCard';
    if(main().querySelector(flip)){if((k===' '||k==='Enter')&&!onControl&&click(flip))done();return;}
    if(main().querySelector(know)){if(k==='1'&&click(again))done();else if((k==='2'||(k===' '&&!onControl))&&click(know))done();return;}
    const index='abcd'.includes(k)?'abcd'.indexOf(k):'1234'.includes(k)?'1234'.indexOf(k):-1;
    if(index>=0){const choice=openQuestion()?.querySelectorAll('.choice')[index];if(choice&&!choice.disabled){done();choice.click();}return;}
    if(k==='ArrowRight'||k==='n'){if(click('#exam3Advance,#exam2Advance,#quizNext'))done();return;}
    if(k==='ArrowLeft'||k==='p'){if(click('#exam3Previous,#exam2Previous,#quizPrev'))done();}
  });
})();
