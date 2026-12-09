import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {webcrypto} from 'node:crypto';

const site = new URL('../site/', import.meta.url);
const read = file => fs.readFileSync(new URL(file, site), 'utf8');

function load() {
  const storage = new Map();
  const ctx = vm.createContext({
    crypto:webcrypto,
    localStorage:{
      getItem:key=>storage.get(key) ?? null,
      setItem:(key,value)=>storage.set(key,String(value))
    }
  });
  const order = [...read('index.html').matchAll(/<script src="([^"?]+)(?:\?[^"]*)?">/g)]
    .map(([,path])=>path).filter(path=>/^(progress|exam2-store|exam4-.*)\.js$/.test(path));
  for (const path of order) vm.runInContext(read(path),ctx,{filename:path});
  return ctx;
}

test('Exam 4 review prompts, source assets, and practice resolve in page load order', () => {
  const {EXAM4_CONTENT:material} = load();
  const lessonIds = new Set(material.lessons.map(l=>l.id));
  assert.equal(lessonIds.size,material.lessons.length);
  assert.deepEqual(Array.from(new Set(material.lessons.map(l=>l.unit))),[
    'Social Psychology III','Stress and Health','Personality','Disorders and Treatment'
  ]);
  assert.equal(lessonIds.size,32);
  for (const lesson of material.lessons) {
    assert.match(lesson.textbookNotes.source,/Discovering Psychology/);
    assert.ok(lesson.textbookNotes.body.length);
    assert.notEqual(lesson.kind,'provisional');
    assert.ok(lesson.questions.some(q=>q.id.startsWith(lesson.id+'-text-q') && q.kind==='textbook'));
    assert.equal(new Set(lesson.terms.map(t=>t.term.toLowerCase())).size,lesson.terms.length,lesson.id);
  }
  assert.equal(material.prompts.length,97);
  assert.equal(new Set(material.prompts.map(p=>material.promptId(p.text))).size,97);
  for (const {lessons} of material.prompts) {
    assert.ok(lessons.length);
    for (const id of lessons) assert.ok(lessonIds.has(id), id);
  }
  assert.ok(fs.existsSync(new URL(material.reviewPath,site)));
  assert.equal(material.diagrams.filter(f=>f.id.startsWith('final-diagram-textbook-')).length,2);
  const slideLessons = material.lessons.filter(l=>l.source.startsWith('Disorders and Treatment I ·'));
  assert.deepEqual(Array.from(slideLessons,l=>l.id),[
    'final-diagnosis','final-asd','final-adhd','final-anxiety','final-anxiety-treatment'
  ]);
  for (const lesson of slideLessons) {
    assert.equal(lesson.kind,'combined');
    assert.ok(lesson.questions.some(q=>q.id.startsWith(lesson.id+'-lecture-i-q') && q.source===lesson.source));
  }
  const slideFigures = material.diagrams.filter(f=>f.id.startsWith('final-diagram-lecture-i-'));
  assert.equal(slideFigures.length,5);
  assert.ok(slideFigures.every(f=>slideLessons.some(l=>l.extraFigures?.includes(f))));
  for (const figure of material.diagrams) assert.ok(fs.existsSync(new URL(figure.image,site)));
  assert.equal(material.videos.length,9);
  for (const video of material.videos) {
    assert.ok(lessonIds.has(video.lessonId));
    assert.ok(video.detail && video.prompt);
  }
  const defenses = material.lessons.find(l=>l.id==='final-defenses-stages');
  assert.match(defenses.examNote,/Individual stages, order and ages are optional/);
  assert.ok(!defenses.questions.some(q=>q.id==='final-defenses-stages-q3'));
  assert.ok(defenses.questions.some(q=>q.choices[q.correct]==='Rationalization'));
  const questions = material.lessons.flatMap(l=>l.questions);
  assert.ok(questions.length >= 56);
  assert.equal(new Set(questions.map(q=>q.id)).size,questions.length);
  assert.equal(new Set(questions.map(q=>q.prompt)).size,questions.length);
  for (const q of questions) {
    assert.match(q.id,/^final-/);
    assert.equal(new Set(q.choices).size,4,q.id);
    assert.ok(q.choices[q.correct] && q.explanation,q.id);
  }
});

test('The schizophrenia email sets the review and practice scope', () => {
  const {EXAM4_CONTENT:material,Exam4ReviewSheet} = load();
  const slideLessons = material.lessons.filter(l=>l.source.startsWith('Disorders and Treatment II and III ·'));
  assert.deepEqual(Array.from(slideLessons,l=>l.id),[
    'final-mood','final-mood-therapy','final-mood-medication',
    'final-personality-disorders','final-psychosis','final-schizophrenia-treatment'
  ]);
  assert.ok(slideLessons.every(l=>l.kind==='combined'));
  const [symptoms,treatment] = slideLessons.slice(-2);
  assert.match(symptoms.examNote,/Class ended at slide 43/);
  assert.match(treatment.examNote,/Concordance rates.*schizovirus theory.*outside the exam scope/);
  assert.ok(symptoms.background.length && treatment.background.length);
  const practice = [...symptoms.questions,...treatment.questions];
  assert.ok(practice.some(q=>q.choices[q.correct].includes('Dopamine antagonists')));
  assert.ok(practice.some(q=>q.choices[q.correct].includes('voice is a hallucination')));
  assert.ok(!practice.some(q=>/subtypes|concordance|delusion of|relative strength of antipsychotic/i.test(q.prompt)));
  assert.deepEqual(Array.from(symptoms.questions.filter(q=>/^final-psychosis-q/.test(q.id)),q=>q.id),['final-psychosis-q2']);
  assert.ok(treatment.questions.some(q=>q.id==='final-schizophrenia-treatment-text-q2'));
  for (const lesson of slideLessons) {
    assert.equal(new Set(lesson.terms.map((term,i)=>term.id || lesson.id+'-c'+i)).size,lesson.terms.length);
  }

  const outsideScope = material.prompts.filter(p=>p.examEligible===false);
  assert.deepEqual(Array.from(outsideScope,p=>p.text),[
    'What are some examples of specific types of delusions?',
    'What are the different subtypes of schizophrenia?'
  ]);
  const root = {innerHTML:'',querySelectorAll:()=>[]};
  Exam4ReviewSheet.render(root, text=>text, outsideScope.map(p=>material.promptId(p.text)), ()=>{}, ()=>{});
  assert.match(root.innerHTML,/Outside the exam scope.*slide 55.*slide 56/);
  assert.match(root.innerHTML,/Lecture 2 meets Monday, December 14, 7:25/);
  assert.match(root.innerHTML,/Kyle completes a count and receives the ball/);
  assert.match(root.innerHTML,/Dec\. 8 · Disorders and Treatment II and III/);
  for (const prompt of outsideScope) {
    assert.ok(root.innerHTML.includes(prompt.text));
    assert.ok(!root.innerHTML.includes(`data-review-prompt="${material.promptId(prompt.text)}"`));
  }
  assert.equal((root.innerHTML.match(/data-review-prompt=/g)||[]).length,95);
});

test('Final Exam marks round-trip without entering the Exam 3 store', () => {
  const a = load(), b = load();
  const final = a.Exam4Store;
  const prompt = a.EXAM4_CONTENT.promptId(a.EXAM4_CONTENT.prompts[0].text);
  final.record('lesson',prompt,{value:true});
  final.record('answer','final-dilemma-q1',{correct:true});
  final.record('answer','final-dilemma-text-q1',{correct:false});
  a.Exam3Store.merge(final.events());
  assert.equal(a.Exam3Store.events().length,0);
  b.Exam4Store.importFile(final.exportFile());
  assert.ok(b.Exam4Store.state().completed.includes(prompt));
  assert.equal(b.Exam4Store.state().questions['final-dilemma-q1'].lastCorrect,true);
  assert.equal(b.Exam4Store.state().questions['final-dilemma-text-q1'].lastCorrect,false);
  assert.throws(()=>b.Exam3Store.importFile(final.exportFile()), /another exam/);
});
