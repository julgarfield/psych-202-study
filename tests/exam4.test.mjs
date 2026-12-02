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
  const slideLessons = material.lessons.filter(l=>l.source.startsWith('Disorders and Treatment I'));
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
  for (const video of material.videos) assert.ok(lessonIds.has(video.lessonId));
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
