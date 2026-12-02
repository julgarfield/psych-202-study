/* Disorders and Treatment I slide notes and original retrieval practice. */
(() => {
  'use strict';

  const lessons = new Map(Exam4Content.lessons.map(lesson => [lesson.id, lesson]));
  function integrate(id, slides, body, terms, practice, links = []) {
    const lesson = lessons.get('final-' + id);
    const source = 'Disorders and Treatment I · slides ' + slides;
    Object.assign(lesson, {body, answer:body.join(' '), source, kind:'combined'});
    lesson.terms.push(...terms.map(([term, definition]) => ({term, definition})));
    lesson.questions.push(...practice.map(([prompt, answer, alternatives, explanation], index) => ({
      id:lesson.id + '-lecture-i-q' + (index + 1),
      prompt, choices:[answer,...alternatives], correct:0, explanation, kind:'lecture', source
    })));
    lesson.links.push(...links);
  }

  integrate('diagnosis', '4–9, 22–23', [
    'The lecture compares statistical unusualness, deviation from an ideal and behavior that causes distress or harm. Unusualness and social expectations give context. Clinicians also consider dysfunction, impairment, development and culture. The American Psychiatric Association publishes the DSM, and the World Health Organization publishes the ICD. Shared labels help clinicians communicate and can also contribute to stigma or a self-fulfilling prophecy if expectations change how a person is treated.',
    'Person-first language puts the person before the diagnosis, as in “person with autism.” Identity-first language can express that autism is part of someone’s identity, as in “autistic person.” Preferences vary. The lecture cautions against diagnosing people from a few observations. It also emphasizes the instability of personality patterns during childhood. Clinical criteria have exceptions for enduring patterns in adolescence, and antisocial personality disorder has a specific minimum age of 18.',
    'A diathesis is a predisposition. The slide examples include genetics, traits, environment and early or prolonged adversity. A precipitating stressor can help trigger symptoms, such as a major life event occurring much later. A diathesis can develop through experience. The same stressor can have different effects across people because of their vulnerabilities, resources and circumstances.'
  ], [
    ['Person-first language','Wording that names the person before the condition, such as “person with autism.”'],
    ['Identity-first language','Wording that places an identity term first, such as “autistic person.”'],
    ['Precipitating stressor','An event or demand that helps trigger the emergence of symptoms.']
  ], [
    ['A diagnosis helps a care team agree on what it is treating. Later, teachers expect less from the student and offer fewer opportunities. What is the trade-off?', 'Shared terminology can help care while expectations can reinforce a label', ['An ICD label eliminates the need to consider impairment or development','Accurate labels prevent social expectations from affecting performance','Statistical rarity determines the diagnosis and predicts the student’s outcome'], 'Diagnosis can support communication. Changed expectations and behavior can also contribute to a self-fulfilling prophecy.'],
    ['Which is identity-first wording in the example used on the slide?', 'Autistic person', ['Person with autism','Person receiving services','Person with a diagnosis'], 'Identity-first wording names the identity first. Person-first wording puts the person before the condition. Preferences vary.'],
    ['Someone develops symptoms after a job loss and had previously experienced years of adversity. Which roles best fit the diathesis–stress model?', 'Earlier adversity can be a predisposition and job loss a trigger', ['Earlier adversity is necessarily a trigger and job loss is inherited vulnerability','Both experiences are sufficient causes because they occur in the same person','Only inherited traits can be predispositions, so the earlier experience is irrelevant'], 'Experience can help create vulnerability, while a later stressor can precipitate symptoms.']
  ]);

  integrate('asd', '10–15', [
    'Autism spectrum disorder involves social communication and interaction differences plus restricted or repetitive patterns. People vary in language, cognitive abilities, interpretation of social situations, sensory sensitivity and support needs. Theory-of-mind tasks measure reasoning about others’ mental states, and performance varies within the spectrum. Stimming can include rocking, spinning or hand movements, sometimes used for self-regulation. Preference for routine is another example of the second domain.',
    'Savant abilities are relatively rare and narrow, such as exceptional visual drawing, memory, arithmetic, music or spatial skill. Use the assigned Stephen Wiltshire video as an example of detailed cityscape drawing. Savantism is distinct from repetitive behavior and does not define ASD.',
    'The slides cite about 70–90% identical-twin concordance, parental age associations and brain-development differences. The example of faster growth early and slower growth in adolescence describes a reported group pattern. Concordance measures agreement in diagnosis within twin pairs and does not indicate how much of one individual’s autism is inherited. Vaccination does not explain ASD. Changes in awareness and diagnostic practice can contribute to increases in recorded diagnoses.',
    'The slides describe the historical intensive ABA approach associated with Ivar Lovaas. It uses operant conditioning, including reinforcing measurable skills that are useful in everyday life. The deck’s 40-hours-per-week figure describes the intensive model it presents. Supports vary in goals and intensity according to individual needs. For the ABA clip, identify what happens before the response, the observable response and what follows it.'
  ], [
    ['Stimming','Repetitive movement or other behavior that may help regulate sensory experience or emotion.'],
    ['Twin concordance','The frequency with which a characteristic or diagnosis is shared within twin pairs.']
  ], [
    ['Why is the lecture’s identical-twin concordance estimate evidence about vulnerability rather than a guarantee?', 'Identical twins can share a diagnosis at a high rate without matching in every pair', ['Twin concordance partitions the genetic contribution within each individual','Twin concordance counts only the number of different brain areas involved','Rates of similar diagnoses prove that every twin had the same developmental exposures'], 'Agreement among identical twins supports a genetic contribution, while incomplete agreement leaves room for other influences.'],
    ['In the ABA example, a child makes a request and immediately gets the requested break. What role does the break play if requesting becomes more frequent?', 'A consequence that reinforces the request', ['An antecedent that occurs before the request','The observable target behavior itself','A conditioned fear response to the request'], 'The break follows the response and can increase its future frequency.'],
    ['Which observation illustrates the narrow talent discussed on slide 12?', 'Drawing a detailed city panorama from memory', ['Repeating a movement when overwhelmed by noise','Avoiding a change to a familiar daily routine','Becoming fatigued during a group conversation'], 'Savantism refers to an exceptional skill in a narrow domain. The other examples concern sensory regulation, routine or social experience.']
  ], [
    {title:'NIMH · Individual support approaches for ASD',url:'https://www.nimh.nih.gov/health/publications/autism-spectrum-disorder'}
  ]);

  integrate('adhd', '16–21', [
    'The lecture emphasizes attention and impulse regulation. ADHD can present with prominent inattention, prominent hyperactivity and impulsivity, or both. Difficulty following instructions, maintaining attention and navigating friendships can result. Consider how persistent the symptoms are, their impact, and whether they occur across settings rather than relying on one observation.',
    'The deck uses estimates of 11% for boys and 4% for girls and discusses possible differences in identification in educational and psychological settings. Treat those as figures presented in class. The slides give an identical-twin concordance estimate of 55%, a hypothesis involving frontal–limbic regulation, and environmental risk factors such as lead exposure, low birth weight and prenatal exposure to alcohol or tobacco.',
    'The lecture’s stimulant examples are Ritalin, Dexedrine and Adderall. They enhance dopamine and norepinephrine signaling, which can improve attention and control of impulsive responses. The medication-versus-placebo chart shows more positive behaviors and fewer negative behaviors with medication on the plotted measures. Operant approaches include training parents and managing the classroom by defining and reinforcing specific behaviors.'
  ], [
    ['Frontal–limbic regulation','The coordination of executive control with systems involved in emotion and motivation.']
  ], [
    ['The ADHD slide reports 55% concordance in identical twins. What does the percentage describe?', 'Agreement in diagnosis among identical twin pairs in the cited data', ['The proportion of each child’s symptoms explained by inherited factors','The percentage of diagnosed children who have identical twins','The chance that all children with a particular prenatal exposure are diagnosed'], 'Concordance is a within-pair agreement measure. The percent is distinct from individual-level causation and population prevalence.'],
    ['Why might a stimulant reduce uncontrolled interruptions?', 'It can strengthen signaling in circuits that support response control', ['It removes the need to learn routines and classroom expectations','It generally improves impulse control by blocking all cortical activity','It reinforces the interruption by providing access to a reward'], 'The lecture links stimulation of dopamine and norepinephrine signaling with improved executive control.'],
    ['A classroom program gives credit when a student begins work after one prompt. Which treatment approach does it illustrate?', 'Classroom management using operant conditioning', ['Cognitive restructuring about feared sensations','Graded exposure with a relaxation response','Biological treatment using an attention-enhancing drug'], 'The teacher defines an observable behavior and arranges a consequence that can reinforce it.']
  ]);

  integrate('anxiety', '24–35', [
    'Anxiety combines strong negative emotion with physical tension while anticipating danger. In GAD, excessive worry across domains occurs more days than not for at least six months and is difficult to control. The slide’s adult criterion pairs this with at least three associated symptoms. It lists restlessness, fatigue, concentration difficulty, irritability, muscle tension and sleep disturbance.',
    'A panic attack is a sudden surge of fear with bodily symptoms. Panic disorder involves recurring unexpected attacks plus persistent concern or behavior changes related to attacks. The lecture reports roughly 22% of Americans have experienced at least one attack. That figure refers to attacks rather than panic disorder. The disorder can occur with or without agoraphobia, which includes fear of places where leaving or obtaining help may be difficult. Specific phobia concerns a defined object or situation. Social anxiety focuses on scrutiny or negative evaluation.',
    'In the OCD cycle, an unwanted thought or urge can increase distress, a ritual can bring temporary relief, and relief can reinforce the ritual. The slides cite identical-twin concordance of 63–87%, possible dysfunction involving the caudate nucleus, and serotonin activity as research clues. The slide also lists childhood streptococcal infection. That association concerns a subset of sudden-onset cases discussed under PANDAS, rather than a general explanation for OCD.',
    'PTSD follows qualifying traumatic exposure and can involve hypervigilance, avoidance, intrusive memories, flashbacks, nightmares, and changes in mood or thinking. The lecture studies PTSD and OCD alongside anxiety disorders. DSM organizes them in separate diagnostic families.'
  ], [
    ['OCD cycle','Intrusion, distress, ritual and temporary relief can form a loop in which relief reinforces the ritual.'],
    ['Caudate nucleus','A basal ganglia structure discussed in the lecture’s account of inhibitory circuits and OCD.']
  ], [
    ['The GAD slide lists six symptoms that can accompany persistent worry. Which set contains only listed examples?', 'Fatigue, irritability and muscle tension', ['Fatigue, flashbacks and repeated checking','Irritability, delusions and intrusive trauma memories','Muscle tension, a single panic attack and grandiosity'], 'The six examples also include restlessness, sleep disturbance and difficulty concentrating.'],
    ['What does the lecture’s estimate that about 22% of people reported at least one panic attack measure?', 'Experience of an attack, which can occur outside panic disorder', ['Prevalence of recurrent attacks and persistent concern in panic disorder','The portion of panic disorder cases that involve agoraphobia','The proportion choosing to avoid social scrutiny after treatment'], 'An isolated attack and the disorder are different outcomes. Panic disorder has additional criteria.'],
    ['In the OCD diagram, how can relief make the next ritual more likely?', 'The ritual removes distress, so the person is more likely to repeat it', ['The relief acts as negative punishment because something unpleasant disappears','The feared intrusion is extinguished once and can no longer return','The ritual reinforces avoidance only if another person provides a reward'], 'Removal of distress can negatively reinforce the compulsion. The reduction can be temporary.'],
    ['Which example most directly illustrates a PTSD intrusion symptom?', 'A recurring nightmare replays aspects of a traumatic event', ['Worry shifts among work, finances and family for months','An unwanted urge to count follows touching a shared surface','Fear mainly arises before speaking in front of strangers'], 'Intrusion involves involuntary re-experiencing of the trauma, including memories, flashbacks and dreams.']
  ], [
    {title:'NIMH · PANS and PANDAS',url:'https://www.nimh.nih.gov/health/publications/pandas'}
  ]);

  integrate('anxiety-treatment', '36–45', [
    'Cognitive therapy identifies and tests interpretations about the self, other people and situations. Cognitive restructuring replaces unsupported automatic predictions with more realistic ones. CBT combines that work with behavior change. The slide’s cycle connects thoughts, feelings and behaviors, each of which can influence the others.',
    'Systematic desensitization gradually presents feared cues while practicing an incompatible response such as relaxation. This is the lecture’s example of classical counterconditioning, changing a conditioned emotional response. VR lets a therapist adjust the cue or difficulty in a simulated setting. ERP for OCD requires exposure to a trigger and practice refraining from the usual ritual. Ritual prevention interrupts the pattern in which short-term relief strengthens the compulsion.',
    'GABA is inhibitory. The slide groups benzodiazepines such as Valium and Xanax with drugs that enhance GABA’s effects. The mechanism is facilitation of GABA-A receptor signaling. For social phobia, the deck says SSRIs can help and emphasizes cognitive and behavioral treatment. For panic disorder, it describes combined medication and CBT as common.',
    'In the slide 43 panic chart, CBT plus imipramine has the tallest bar at the treatment endpoint, followed by CBT alone, imipramine alone and placebo. The measured outcome is the percentage with reduced symptoms. The trial’s follow-up addresses a different outcome after treatment ends. In slide 45, the two OCD groups that received ERP showed similar improvements and lower symptom scores at week 12 than the clomipramine-only group. Those comparisons support disorder- and outcome-specific conclusions.'
  ], [
    ['Conditioned emotional response','A learned feeling, such as fear, elicited by a cue after conditioning.'],
    ['Counterconditioning','Pairing a cue with conditions that elicit a different response from the one originally learned.'],
    ['Benzodiazepines','Medications that enhance inhibitory signaling at GABA-A receptors.']
  ], [
    ['Which example illustrates cognitive restructuring before a class presentation?', 'Test the prediction that one mistake will make the audience reject the whole talk', ['Practice avoiding all situations where the prediction could be tested','Pair relaxation with a fear cue without examining the prediction','Ask a clinician to infer the prediction from an ambiguous image'], 'Restructuring asks the person to examine the evidence for the interpretation and consider a more realistic possibility.'],
    ['How does the snake example illustrate counterconditioning?', 'A practiced relaxed response is paired with gradually presented fear cues', ['Relief reinforces the person’s ritual after each exposure to a fear cue','An unfamiliar cue is paired with danger so that fear spreads to it','A medication affects the person’s fear response without using a cue hierarchy'], 'In systematic desensitization, controlled exposure is paired with a response that competes with fear.'],
    ['What can you infer from the tallest bar in the slide 43 panic treatment chart?', 'The combined group had the highest observed response at the measured endpoint', ['The combined group had the lowest relapse risk after treatment stopped','Imipramine alone outperformed CBT alone on the displayed measure','The difference between every pair of bars was statistically significant'], 'The chart compares how many improved after treatment. It does not show significance tests or later outcomes.'],
    ['What is supported by the slide 45 comparison at week 12?', 'The groups receiving ERP had similarly low symptom scores', ['Clomipramine alone produced lower symptom scores than both ERP groups','Placebo reached the same endpoint as the combined treatment','ERP improved symptoms only when paired with clomipramine'], 'Both ERP conditions improved more than medication alone on the plotted symptom measure. The trial did not show a reliable difference between the two ERP conditions.']
  ], [
    {title:'Barlow et al. (2000) · Panic treatment trial',url:'https://pubmed.ncbi.nlm.nih.gov/10815116/'},
    {title:'Foa et al. (2005) · OCD treatment trial',url:'https://pubmed.ncbi.nlm.nih.gov/15625214/'}
  ]);
})();
