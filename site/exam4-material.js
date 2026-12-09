(() => {
  'use strict';
  const {lessons} = Exam4Content;
  const chapters = EXAM4_REVIEW;
  const promptId = text => 'final-review-' + StudyProgress.fingerprint(text);
  const reviewPath = 'assets/exam4/exam-4-review.docx';
  const scope = 'Social Psychology 13-10 and 13-11, Stress and Health ch. 16 (skip 16-5), Personality ch. 12 (skip 12-7), and Disorders and Treatment chs. 14–15.';
  const coverageNote = 'Disorders and Treatment I covers diagnosis, neurodevelopmental disorders, anxiety, OCD and PTSD. The Dec. 1, 3 and 8 lecture notes add examples and study emphasis. Parts II and III cover mood and personality disorders through slide 43. Use Becky A.’s exam update on the review sheet for the assigned schizophrenia material.';
  const videos = [
    ['How to make stress your friend', 'https://www.ted.com/talks/kelly_mcgonigal_how_to_make_stress_your_friend', 'Which cardiovascular result was measured in a lab? Which findings came from observation?', 'body-social', 1, 'The class playback distinguishes the lab stress task, in which reframing stress changed the blood-vessel response, from observational findings about beliefs, helping and mortality.'],
    ['ASD repetitive behavior (stimming)', 'https://www.youtube.com/watch?v=4ALy6I1J1uo', 'Describe the repeated movement and a possible sensory or regulatory function.', 'asd', 3, 'In the recorded classroom clip, children repeatedly move their hands or fingers and one repeatedly jumps. The lecture discusses sensory regulation as one possible function.'],
    ['Autistic savant · Stephen Wiltshire', 'https://www.youtube.com/watch?v=CqKRfZHpYBs', 'What narrow skill is demonstrated and why does it illustrate savantism?', 'asd', 3, 'The class clip shows Wiltshire sketching the London Eye and working on a panorama after observing Mexico City from the air. It illustrates unusually strong visual memory and drawing skill.'],
    ['ABA treatment for ASD', 'http://go.wisc.edu/965559', 'Identify an antecedent, an observable skill and the consequence that follows it.', 'asd', 3, 'The historical classroom clip shows a therapist praising Austin after counting beans. In a separate exercise, Kyle completes a count and receives the ball. Identify the prompt, target response and reinforcement.'],
    ['Obsessive-compulsive disorder', 'https://www.youtube.com/watch?v=obJMeV_ESj8', 'Distinguish the intrusive thought from the behavior or ritual that follows.', 'anxiety', 3, 'The instructor describes a woman distressed by recurring intrusive thoughts and rituals that feel difficult to control. Identify which experience is an obsession and which action is a compulsion while viewing.'],
    ['Systematic desensitization for snake phobia', 'http://go.wisc.edu/cw53kd', 'Identify the fear hierarchy and the response paired with each step.', 'anxiety-treatment', 3, 'The Dec. 8 lecture describes the clip as an example of counterconditioning. Look for progressively harder snake cues paired with relaxation.'],
    ['Virtual reality treatment for phobia', 'http://go.wisc.edu/xb2636', 'How does the virtual setting let a clinician vary the level of exposure?', 'anxiety-treatment', 3, 'The instructor describes using simulated height or flight situations in small, adjustable steps. Observe how a simulation can prepare someone for the real situation.'],
    ['Manic episode', 'http://go.wisc.edu/00m3b9', 'Which changes in activity, speech or judgment distinguish the example from ordinary good mood?', 'mood', 3, 'The lecture points to this assigned example for independent viewing. Look for a cluster such as a decreased need for sleep, rapid speech, grandiosity, high activity or risky decisions.'],
    ['Narcissistic personality disorder', 'http://go.wisc.edu/su472a', 'What enduring interpersonal patterns does the clip illustrate?', 'personality-disorders', 3, 'The lecture points to this assigned example for independent viewing. Compare the patterns you see with the course’s three anchors: grandiosity, need for admiration and limited empathy.']
  ].map(([title,url,prompt,lesson,chapter,detail]) => ({title,url,prompt,detail,lessonId:'final-'+lesson,chapter,source:'Exam 4 review sheet'}));

  const diagrams = [];
  function figure(id, lesson, title, image, source, alt, prompt, answer, choice, distractors) {
    const diagramId = 'final-diagram-' + id;
    const entry = {
      id: diagramId, image, title, alt, caption: source, source, prompt, answer,
      question: {id:diagramId, prompt, choices:[choice,...distractors], correct:0, explanation:answer}
    };
    diagrams.push(entry);
    const target = lessons.find(item => item.id === 'final-' + lesson);
    (target.extraFigures ||= []).push(entry);
  }

  figure('position','aggression','Intrauterine position','assets/exam4/fetal-position.png','Social Psychology III · slide 26',
    'Diagram of a mouse litter with 0M, 1M and 2M fetal positions. The left side marks female examples.',
    'What does 2M identify in the female examples on the left?',
    'A female between two male fetuses is classified 2M. The example compares naturally differing exposure before birth.',
    'A female fetus with two male neighbors',['A male with two female neighbors','A female with no male neighbors','A litter with two pregnant mothers']);
  figure('gas','gas','General Adaptation Syndrome','assets/exam4/gas.jpg','Stress and Health · slide 7',
    'Stress resistance rises after initial alarm, remains elevated during resistance, then declines during exhaustion.',
    'What does the late decline represent?',
    'The model’s exhaustion phase represents dwindling resources after a sustained demand.',
    'Exhaustion after a prolonged stressor',['Primary appraisal of an unfamiliar cue','Resistance immediately after the initial alarm','Low demand before the stressor']);
  figure('amygdala','sam-hpa','The amygdala and learned fear','assets/exam4/fear.jpg','Stress and Health · slide 8',
    'Tone and shock information converge on the amygdala, connected to the rodent’s freezing response.',
    'Which structure helps process the learned fear significance of a cue?',
    'The amygdala is the lecture focus. The labeled sensory relays and conditioning terminology are supporting context.',
    'Amygdala',['Adrenal cortex','Auditory thalamus alone','Anterior pituitary']);
  figure('sam-hpa','sam-hpa','SAM and HPA pathways','assets/exam4/sam-hpa.jpg','Stress and Health · slide 9',
    'Comparison of faster sympathetic SAM signaling with the slower hormonal HPA pathway.',
    'Which pathway is slower and associated with cortisol?',
    'HPA is slower and associated with cortisol. SAM is the faster pathway associated with epinephrine and norepinephrine.',
    'HPA axis',['SAM system','Motor cortex pathway','Sympathetic spinal reflex']);
  figure('hostility','status-heart','Hostility and heart disease','assets/exam4/hostility.jpg','Stress and Health · slide 15',
    'Bar chart of coronary heart disease incidents by hostility percentile. The highest hostility group has the most incidents.',
    'What is the appropriate inference from the chart?',
    'The highest hostility group had the most observed incidents. The chart describes an association and cannot alone establish cause.',
    'The highest hostility group had the most observed incidents',['Incidents fall steadily across all groups','The chart directly tests competitive striving','The chart proves hostility causes every incident']);
  figure('iceberg','freud','Freud’s iceberg model','assets/exam4/iceberg.jpg','Personality · slide 8',
    'The iceberg illustrates conscious awareness above water and preconscious and unconscious material below.',
    'What does the submerged portion of the iceberg represent?',
    'The submerged portion depicts material outside current awareness. Preconscious content can be recalled, while unconscious content is outside direct awareness.',
    'Mental content outside current awareness',['Only the superego’s moral rules','All information currently in awareness','Differences between personality inventories']);
  figure('defenses','defenses-stages','Freudian defenses','assets/exam4/defenses.jpg','Personality · slide 10',
    'Table lists defensive responses and examples, including repression, projection and displacement.',
    'Which mechanism redirects an emotion to a safer target?',
    'Displacement changes the target of an emotion. Projection attributes the emotion to another person.',
    'Displacement',['Projection','Repression','Reaction formation']);
  figure('stages','defenses-stages','Psychosexual stages','assets/exam4/psychosexual.png','Personality · slide 12',
    'Table of Freud’s proposed oral, anal, phallic, latency and genital stages.',
    'Which stage follows the phallic stage in the historical model?',
    'In Freud’s proposal, latency follows the phallic stage and precedes the genital stage.',
    'Latency',['Anal','Oral','Genital']);
  figure('needs','approaches','Maslow’s hierarchy of needs','assets/exam4/needs.png','Personality · slide 19',
    'Pyramid from physiological needs through safety, belonging and esteem to self-actualization.',
    'What concept is shown at the highest level?',
    'Maslow’s model puts self-actualization above physiological, safety, belonging and esteem needs.',
    'Self-actualization',['Belonging','Safety','Esteem']);
  figure('eysenck','traits','Eysenck’s two-factor model','assets/exam4/eysenck.jpg','Personality · slide 23',
    'Two intersecting axes represent introversion to extraversion and emotional stability to neuroticism.',
    'Which two dimensions organize the diagram?',
    'The horizontal axis is introversion–extraversion. The vertical axis is emotional stability–neuroticism.',
    'Extraversion and neuroticism',['Openness and conscientiousness','Agreeableness and openness','Extraversion and agreeableness']);
  figure('big-five','traits','The Big Five traits','assets/exam4/big-five.jpg','Personality · slide 25',
    'Table contrasts traits and sample descriptions on five personality dimensions.',
    'Which trait includes a contrast between organization and disorganization?',
    'The table uses organized versus disorganized as an illustration of conscientiousness.',
    'Conscientiousness',['Neuroticism','Agreeableness','Extraversion']);

  figure('textbook-dilemma','dilemma','The dilemma in prison years','assets/exam4/textbook-dilemma.png',
    'Original study figure · Discovering Psychology §13-10, Fig. 13.17',
    'Years for A and B: mutual silence 1 and 1, mutual confession 10 and 10, A alone confesses 0 and 20, B alone confesses 20 and 0.',
    'Which outcome is better for both prisoners than mutual confession?',
    'Mutual silence gives each one year. Mutual confession gives each ten years.',
    'Each stays silent',['Each confesses','A alone confesses','B alone confesses']);
  figure('textbook-hpa-feedback','sam-hpa','SAM and HPA with negative feedback','assets/exam4/textbook-hpa-feedback.png',
    'Original study figure · Discovering Psychology §16-2, Fig. 16.4',
    'Threat appraisal can start overlapping pathways. SAM releases epinephrine and norepinephrine. HPA releases cortisol, which helps limit further HPA activation through feedback.',
    'Which part of the chart shows a signal helping to slow the response?',
    'Cortisol participates in feedback that helps limit further HPA activation.',
    'Cortisol’s feedback on the HPA axis',['The perception of an initial threat','The fast sympathetic signal to the adrenal medulla','Release of norepinephrine into the bloodstream']);

  figure('lecture-i-adhd','adhd','ADHD medication and observed behavior','assets/exam4/adhd-medication.jpg','Disorders and Treatment I · slide 20',
    'Two groups of bars compare medication with placebo. Medication shows higher rates of the three positive behaviors and fewer of the four negative behaviors.',
    'How do the positive and negative behavior measures differ in direction?',
    'The medication group had more positive behaviors and fewer negative behaviors on the measures shown.',
    'Positive behaviors increased while negative behaviors decreased',['Both categories increased','Both categories decreased','Positive behaviors decreased while negative behaviors increased']);
  figure('lecture-i-ocd-cycle','anxiety','The OCD cycle','assets/exam4/ocd-cycle.jpg','Disorders and Treatment I · slide 32',
    'Four arrows loop from obsessions to anxiety, then to compulsions and temporary relief, and back to obsessions.',
    'Which part of the cycle helps maintain the compulsion?',
    'Temporary relief after the ritual can strengthen the behavior through negative reinforcement.',
    'Temporary relief after a ritual',['The initial intrusive thought alone','The gradual introduction of feared cues','A drop in worry before the trigger appears']);
  figure('lecture-i-cbt','anxiety-treatment','CBT and the links between thoughts, feelings and actions','assets/exam4/cbt-cycle.jpg','Disorders and Treatment I · slide 38',
    'Thoughts, feelings and behavior are connected by arrows pointing in both directions.',
    'What does the direction of the arrows illustrate?',
    'Thoughts, feelings and actions influence one another. CBT can intervene at more than one point.',
    'Changes can spread in either direction',['Behavior always changes first','Thoughts alone determine the outcome','Emotions never affect behavior']);
  figure('lecture-i-panic','anxiety-treatment','Panic treatment comparison','assets/exam4/panic-treatment.jpg','Disorders and Treatment I · slide 43',
    'Percentage with reduced panic symptoms after treatment. CBT plus imipramine has the highest bar, followed by CBT, imipramine and placebo.',
    'Which bar represents the largest observed response at the treatment endpoint?',
    'CBT plus imipramine had the highest observed response. The chart does not report significance tests or follow-up after discontinuation.',
    'CBT plus imipramine',['Imipramine alone','Placebo alone','CBT alone']);
  figure('lecture-i-ocd-treatment','anxiety-treatment','OCD treatment across 12 weeks','assets/exam4/ocd-treatment.jpg','Disorders and Treatment I · slide 45',
    'Symptom scores decline over time in all four groups. Exposure and ritual prevention, with or without clomipramine, shows the largest declines. Medication alone improves more than placebo.',
    'Which treatment component is shared by the two lowest symptom lines at week 12?',
    'Both groups received exposure and ritual prevention. The two ERP groups had similar outcomes in this study.',
    'Exposure and ritual prevention',['Clomipramine','Pill placebo','Relaxation training alone']);

  const byId = new Map(lessons.map(l => [l.id, l]));
  const groups = [
    ['Explanations for helping','altruism'], ['Aggression concepts','aggression'],
    ['Stress pathways','sam-hpa'], ['Appraisal and coping','appraisal'],
    ['Freud’s model','freud'], ['Personality dimensions','traits'],
    ['Personality assessment','assessment'], ['Anxiety and related disorders','anxiety'],
    ['Mood disorders','mood'], ['Personality disorder patterns','personality-disorders'],
    ['Psychosis and schizophrenia','psychosis']
  ].map(([title,id]) => {
    const {source,terms,textbookNotes} = byId.get('final-' + id);
    return {
      title, source: source + ' · ' + textbookNotes.source,
      items: terms.map(({term,definition}) => ({name:term,function:definition}))
    };
  });
  const prompts = chapters.flatMap(ch => [...ch.lecture,...ch.text]);
  const sources = [
    {title:'Social Psychology III', detail:'Slides, two caption tracks and textbook §§13-10–13-11'},
    {title:'Stress and Health', detail:'Slides, two caption tracks including the in-class TED talk, and textbook §§16-1–16-4 and 16-6'},
    {title:'Personality', detail:'Slides, Dec. 1 spoken captions and visual descriptions, and textbook §§12-1–12-6'},
    {title:'Disorders and Treatment', detail:'Disorders and Treatment I–III slides, Dec. 3 and 8 lecture tracks, assigned clip notes, Becky A.’s exam update and textbook Chapters 14–15'}
  ];

  globalThis.EXAM4_CONTENT = {lessons,groups,diagrams,videos,sources,prompts,promptId,scope,coverageNote,reviewPath};

  function renderReview(root, esc, completed, onCheck, onLesson) {
    const section = (heading, items) => items.length ? `<div class="review-block"><h3>${heading}</h3><ol class="review-questions">${items.map(p => {
      const id = promptId(p.text);
      const prompt = p.examEligible === false ? `<span>${esc(p.text)}</span>` :
        `<label><input type="checkbox" data-review-prompt="${id}" ${completed.includes(id)?'checked':''}> ${esc(p.text)}</label>`;
      const note = p.examNote ? `<p class="subtle">${esc(p.examNote)}</p>` : '';
      return `<li>${prompt}${note}<div class="review-links">${p.lessons.map(id => `<button class="text-btn" data-review-lesson="${id}">Study ${esc(byId.get(id).title)}</button>`).join('')}</div></li>`;
    }).join('')}</ol></div>` : '';
    const displayVideos = chapter => videos.filter(v => v.chapter === chapter).map(v => `<li><a href="${esc(v.url)}" target="_blank" rel="noopener noreferrer">${esc(v.title)}</a><p>${esc(v.detail)}</p><p class="subtle">${esc(v.prompt)}</p></li>`).join('');
    const download = `<a class="btn review-download" href="${reviewPath}" download="Exam 4 review sheet.docx">Download original review sheet</a>`;
    const schizophreniaUpdate = `<section class="review-scope" id="final-schizophrenia-scope">
      <h3>Becky A.’s exam update · Schizophrenia</h3>
      <p>Class ended at slide 43, the last personality disorders slide. Study these schizophrenia slides and use Chapters 14 and 15 to supplement them.</p>
      <ul>
        <li><strong>Slide 44.</strong> Psychosis means losing touch with reality. It distinguishes schizophrenia from the other disorders as presented in this unit.</li>
        <li><strong>Slides 45 and 47.</strong> Read for the general characteristics. Individual symptom lists on these slides are for familiarity.</li>
        <li><strong>Slide 46.</strong> Distinguish a delusion (a fixed false belief) from a hallucination (a perception without a corresponding outside stimulus).</li>
        <li><strong>Slides 48–51.</strong> Recognize examples of positive symptoms (added or distorted functions) and negative symptoms (reduced functions).</li>
        <li><strong>Slides 54 and 57.</strong> Know the lecture’s excess-dopamine account and how dopamine antagonists reduce signaling. Know that schizophrenia has fairly high heritability and is associated with structural brain differences. Enlarged ventricles are an example from the photo. Specific structures are optional.</li>
        <li><strong>Slides 56 and 59.</strong> Apply the diathesis–stress model and remember that the course emphasizes medication plus psychotherapy as the most effective treatment.</li>
      </ul>
      <p class="review-exclusion"><strong>Outside the exam scope</strong>Specific delusion types (slide 50), all of slides 52–53 and 58, concordance rates (slide 55), the schizovirus theory (slide 56), and historical schizophrenia subtypes listed on the original review sheet.</p>
    </section>`;
    root.innerHTML = `<div class="exam3-review"><h1>Exam 4 review sheet</h1>
      <p>Lecture 2 meets Monday, December 14, 7:25–9:25 p.m. Central in the regular classroom. 56 questions. Exam 4 is noncumulative.</p>
      ${download}
      <section class="review-scope"><h2>Exam scope</h2><p>${esc(scope)}</p><p>These instructor prompts are a sample of the material. Check an item when you can explain it from memory.</p><a href="#final-schizophrenia-scope">Schizophrenia exam update</a>
      <p class="subtle">The linked recordings are from Lecture 1 and announce that section’s exam time. The exam time above comes from the Lecture 2 review sheet.</p></section>
      <nav class="review-jump" aria-label="Jump to a chapter">${chapters.map((c,i) => `<a href="#final-review-ch-${i}">${esc(c.title.split(': ')[1].split(' (')[0])}</a>`).join('')}</nav>
      ${chapters.map((c,i) => {
        const recordings = {
          2: [['Dec. 1 · Personality','https://mediaspace.wisc.edu/media/1_2l0gup98']],
          3: [['Dec. 3 · Disorders and Treatment I','https://mediaspace.wisc.edu/media/1_2l49lpbx'],
              ['Dec. 8 · Disorders and Treatment II and III','https://mediaspace.wisc.edu/media/1_tnlhx4xf']]
        }[i];
        const clips = displayVideos(i);
        return `<section class="review-chapter" id="final-review-ch-${i}"><h2>${esc(c.title)}</h2>
          ${recordings ? `<p class="topic-source">Lecture recordings · ${recordings.map(([title,url]) => `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(title)}</a>`).join(' · ')}</p>` : ''}
          ${i === 3 ? schizophreniaUpdate : ''}
          ${section('Lecture questions',c.lecture)}
          ${section('Textbook questions',c.text)}
          ${clips ? `<div class="review-block"><h3>Assigned videos</h3><ul>${clips}</ul></div>` : ''}
          ${c.notes.map(n => `<p class="review-exclusion">${esc(n)}</p>`).join('')}</section>`;
      }).join('')}</div>`;
    for (const box of root.querySelectorAll('[data-review-prompt]')) {
      box.onchange = () => onCheck(box.dataset.reviewPrompt, box.checked);
    }
    for (const button of root.querySelectorAll('[data-review-lesson]')) {
      button.onclick = () => onLesson(button.dataset.reviewLesson);
    }
  }

  globalThis.Exam4ReviewSheet = {render: renderReview};
})();
