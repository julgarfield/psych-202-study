(() => {
  'use strict';
  const lessons = [];
  function add(unit, id, title, source, kind, body, terms, recall, practice, links = []) {
    const lessonId = 'final-' + id;
    lessons.push({
      id: lessonId, unit, title, source, kind, body, recall, links,
      answer: body.join(' '),
      terms: terms.map(([term, definition]) => ({term, definition})),
      questions: practice.map(([prompt, answer, distractors, explanation], i) => ({
        id: lessonId + '-q' + (i + 1), prompt, choices: [answer, ...distractors],
        correct: 0, explanation, kind, source
      }))
    });
  }

  globalThis.Exam4Content = {lessons, add};
})();
