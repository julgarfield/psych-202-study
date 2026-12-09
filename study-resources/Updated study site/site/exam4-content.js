(() => {
  'use strict';
  const lessons = [];
  function add(unit, id, title, source, kind, body, terms, recall, practice, links = []) {
    const lessonId = 'final-' + id;
    const lesson = {
      id: lessonId, unit, title, source, kind, body, recall, links,
      answer: body.join(' '),
      terms: terms.map(([term, definition, id]) => ({term, definition, ...(id ? {id} : {})})),
      questions: practice.map(([prompt, answer, distractors, explanation, suffix], i) => ({
        id: lessonId + '-' + (suffix ?? 'q' + (i + 1)), prompt, choices: [answer, ...distractors],
        correct: 0, explanation, kind, source
      }))
    };
    lessons.push(lesson);
    return lesson;
  }

  globalThis.Exam4Content = {lessons, add};
})();
