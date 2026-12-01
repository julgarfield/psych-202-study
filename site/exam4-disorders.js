(() => {
  'use strict';
  const {add} = Exam4Content;
  const nimh = (title, path) => ({
    title: 'NIMH · ' + title,
    url: 'https://www.nimh.nih.gov/health/topics/' + path
  });
  const clinical = (id, title, ...detail) => add('Disorders and Treatment', id, title,
    'Chapters 14–15 review prompts · Provisional companion notes', 'provisional', ...detail);
  const stimulation = nimh('Brain stimulation therapies', 'brain-stimulation-therapies/brain-stimulation-therapies');
  const dsm = {title:'American Psychiatric Association · DSM',url:'https://www.psychiatry.org/patients-families/what-is-the-dsm/'};

  clinical('diagnosis', 'What counts as a disorder? DSM, ICD and vulnerability', [
    'Common ways to think about disorder include distress, impairment in daily life, dysfunction and marked deviation from expectations. Unusual behavior alone is insufficient. Context, development and culture matter, and some disorders cause more impairment than subjective distress. Diagnosis uses specific patterns and thresholds.',
    'DSM-5-TR is the American Psychiatric Association’s Diagnostic and Statistical Manual of Mental Disorders. ICD-11 is the World Health Organization’s international classification, including mental and behavioral disorders. Both organize diagnoses, while ICD also covers health conditions more broadly.',
    'The child-diagnosis prompt asks about the stability of personality while development is still underway. Clinicians distinguish enduring, pervasive impairment from age-typical shifts. Check the lecture’s formulation when supplied: modern diagnosis is nuanced, with some personality disorders diagnosable in adolescents when criteria are met, while antisocial personality disorder requires adulthood and evidence of conduct disorder before 15.',
    'In the diathesis–stress model, a diathesis is a vulnerability, such as genetic risk or earlier experiences. Stressors can contribute to the emergence of symptoms in a vulnerable person. Protective factors and individual histories affect outcomes. A vulnerability increases risk rather than guaranteeing a disorder.'
  ], [
    ['Distress and impairment','Distress concerns suffering. Impairment concerns interference with daily roles and functioning.'],
    ['DSM and ICD','Diagnostic manual from the American Psychiatric Association and international classification from WHO.'],
    ['Diathesis–stress model','Vulnerability and stress interact to affect the likelihood of a disorder.']
  ], 'Explain why atypicality alone is insufficient. Compare DSM and ICD and apply the diathesis–stress model.', [
    ['A culturally expected behavior is statistically rare but causes no distress or impairment. What is the best conclusion?', 'Rarity alone is insufficient to establish a disorder', ['Rarity is sufficient regardless of context','The absence of distress proves no disorder can exist','The behavior must be classified the same way in every setting'], 'Disorder judgments consider context and functioning as well as statistical frequency.'],
    ['Which scenario illustrates the diathesis–stress model?', 'An existing vulnerability interacts with sustained life stress', ['Stress produces identical symptoms in every person','Genetic vulnerability makes circumstances irrelevant','Symptoms arise only after a single severe event'], 'Predisposition and environmental demand can jointly influence outcomes.'],
    ['Which organization publishes the ICD?', 'World Health Organization', ['American Psychiatric Association','American Psychological Association','National Institute of Mental Health'], 'WHO publishes the ICD. The American Psychiatric Association publishes the DSM.']
  ], [dsm,{title:'WHO · ICD-11 clinical descriptions',url:'https://www.who.int/publications-detail-redirect/9789240077263'}]);

  clinical('asd', 'Autism spectrum disorder and behavioral supports', [
    'Autism spectrum disorder (ASD) involves persistent differences or difficulties in social communication and interaction plus restricted or repetitive behaviors, interests or activities. Examples include difficulty with back-and-forth conversation, strong preference for routines, repetitive movements and sensory differences. The breadth of presentations, strengths and support needs is why it is called a wide spectrum.',
    'Savantism describes a striking skill in a narrow area relative to the person’s broader profile. A strong skill in detailed drawing or memory can coexist with support needs. Savant abilities occur in some autistic people and are neither universal nor diagnostic. The Steven Wiltshire clip is the assigned example.',
    'ASD has substantial genetic contributions and multiple developmental risk factors. No single pathway accounts for all cases. Applied Behavior Analysis (ABA) uses principles of learning to assess what precedes and follows a behavior, define an observable goal and reinforce useful skills. For example, it can help a child learn an effective way to request a break. Goals and methods should respect autonomy, preferences and useful self-regulation. Repetitive movement can serve a regulatory function.'
  ], [
    ['ASD core domains','Social communication and interaction differences plus restricted or repetitive patterns.'],
    ['Savantism','An exceptional circumscribed ability alongside a broader uneven ability profile.'],
    ['Applied Behavior Analysis (ABA)','Uses observation and learning principles to develop useful skills and track change.']
  ], 'Explain the two ASD domains, why support needs vary, and how ABA can teach a functional skill.', [
    ['Which pairing best captures the two core ASD domains?', 'Social communication differences and restricted or repetitive patterns', ['Inattention and impulsivity','Delusions and reduced emotional expression','Panic attacks and fear of recurrence'], 'Both domains are central to ASD. Individuals differ in how they appear and how much support they need.'],
    ['Which example illustrates ABA?', 'Measuring and reinforcing use of a functional request in everyday situations', ['Inferring traits from inkblots','Changing seasons to test mood effects','Assessing recall of unrelated word lists'], 'ABA defines and tracks observable skills and shapes behavior through learning principles.'],
    ['What is the relationship between savantism and ASD?', 'It can occur alongside ASD, while ASD presentations vary widely', ['It is required for ASD diagnosis','It is another term for repetitive behavior','It rules out social communication differences'], 'A narrow exceptional skill characterizes savantism, not all autism.']
  ], [nimh('Autism spectrum disorder','autism-spectrum-disorders-asd')]);

  clinical('adhd', 'ADHD symptoms, risk and treatment approaches', [
    'ADHD involves persistent patterns of inattention and/or hyperactivity and impulsivity that interfere with functioning. Inattention can include forgetting tasks or losing materials. Hyperactivity can include restlessness and excessive activity. Impulsivity can include interrupting or acting before considering consequences. Symptoms begin in childhood and generalize across relevant settings.',
    'Genetic influences are substantial. Developmental and environmental risk factors can contribute, and similar symptoms can have other causes. ADHD is not explained by ordinary boredom or a lack of effort.',
    'Stimulant medications can improve attention and impulse regulation through effects on dopamine and norepinephrine signaling. The word stimulant refers to the drug class, while the clinical goal is better self-regulation. Behavioral approaches include parent training, structured routines, clear instructions, classroom supports and reinforcement for defined target behaviors.'
  ], [
    ['Inattention','Persistent difficulty sustaining focus, organizing tasks or keeping track of materials.'],
    ['Hyperactivity and impulsivity','Excessive movement or restlessness and difficulty inhibiting responses.'],
    ['Behavioral support for ADHD','Use structure, prompts and reinforcement to help build functional habits.']
  ], 'Give separate examples of inattention and impulsivity, then compare medication and behavioral approaches.', [
    ['Which example best illustrates impulsivity?', 'Blurting out an answer before the question is finished', ['Losing an assignment before turning it in','Forgetting an appointment','Missing details in a written instruction'], 'Answering before the question ends reflects difficulty inhibiting a response.'],
    ['Why are stimulants used in ADHD?', 'They can support attention and regulation through catecholamine signaling', ['They replace the need for attention across all settings','They mainly teach organizational habits through reinforcement','They specifically reduce delusions and hallucinations'], 'Common stimulants act on dopamine and norepinephrine systems and can improve regulation.'],
    ['Which approach is a behavioral support?', 'Breaking assignments into smaller steps and reinforcing completion', ['Giving an ambiguous story prompt','Using a medication as the sole strategy','Relying on a single retrospective symptom report'], 'Structured steps and reinforcement change the environment and behavior.']
  ], [nimh('ADHD','attention-deficit-hyperactivity-disorder-adhd')]);

  clinical('anxiety', 'GAD, panic, phobias, OCD and PTSD', [
    'The review groups five conditions together as taught in lecture. In current DSM organization, OCD and PTSD have separate categories from anxiety disorders. Generalized anxiety disorder (GAD) involves persistent hard-to-control worry across domains, often with tension, fatigue or sleep difficulty. Panic disorder involves recurrent unexpected panic attacks plus ongoing concerns or behavior changes related to more attacks. A specific phobia is a marked and persistent fear of a specific object or situation with avoidance or intense distress.',
    'Obsessive-compulsive disorder (OCD) involves obsessions, compulsions or both. Obsessions are intrusive, unwanted thoughts, urges or images. Compulsions are repeated acts or mental rituals intended to reduce distress or prevent a feared outcome. Relief can reinforce the ritual. Genetic liability, brain circuits and learning can contribute.',
    'Post-traumatic stress disorder (PTSD) can follow exposure to trauma. Clusters include intrusion or re-experiencing, avoidance, negative changes in cognition or mood, and heightened arousal or reactivity. An isolated strong reaction immediately after trauma is insufficient for the disorder.'
  ], [
    ['GAD','Persistent difficult-to-control worry across multiple topics.'],
    ['Panic disorder','Recurrent unexpected panic attacks followed by persistent concern or behavior change.'],
    ['Specific phobia','Persistent disproportionate fear and avoidance of a defined trigger.'],
    ['Obsession versus compulsion','Intrusive mental event versus an act or mental ritual performed in response.'],
    ['PTSD','Post-trauma intrusions, avoidance, changes in mood or thoughts, and heightened arousal.']
  ], 'Identify each condition from its distinguishing features. Explain why relief after a ritual can maintain it.', [
    ['Unexpected attacks are followed by weeks of worry about another attack. Which pattern fits?', 'Panic disorder', ['Generalized anxiety disorder','Specific phobia','Obsessive-compulsive disorder'], 'The distinguishing combination is unexpected attacks and ongoing concern or behavior change.'],
    ['A distressing intrusive thought leads to repeated mental counting until anxiety falls. What is the counting?', 'A compulsion', ['An obsession','A panic attack','A trauma intrusion'], 'A compulsion can be a mental ritual intended to reduce distress.'],
    ['Which cluster most specifically distinguishes PTSD from broad generalized worry?', 'Trauma-linked intrusions and avoidance alongside changes in mood and arousal', ['Worry about work, school and money','Fear limited to one kind of animal','Repeated checking after contamination thoughts'], 'PTSD includes symptoms tied to trauma exposure.'],
    ['What process may maintain compulsive checking?', 'Removal of immediate anxiety reinforces the checking', ['Checking creates immunity to future anxiety','Relief punishes the checking response','The behavior is fully explained by sensory habituation'], 'Removing something aversive after an action can strengthen the action through negative reinforcement.']
  ], [nimh('Anxiety disorders','anxiety-disorders'),nimh('OCD','obsessive-compulsive-disorder-ocd'),nimh('PTSD','post-traumatic-stress-disorder-ptsd')]);

  clinical('anxiety-treatment', 'Cognitive therapy, exposure and anxiety medication', [
    'Cognitive therapy examines interpretations and beliefs that sustain distress. Cognitive-behavioral therapy (CBT) combines work on thoughts with behavior change, such as practicing new responses or testing a prediction. For phobias, exposure addresses avoidance by helping the person approach feared cues in a structured way. Systematic desensitization traditionally pairs relaxation with a graded fear hierarchy, from less to more feared situations. Virtual reality can present controlled versions of feared cues.',
    'Exposure and response prevention (ERP) for OCD involves confronting a trigger while allowing anxiety to fall or become tolerable without performing the usual ritual. This differs from reassuring the person every time a fear appears.',
    'SSRIs and SNRIs are commonly used for several anxiety disorders. Benzodiazepines can reduce anxiety quickly in some settings but have important risks, including dependence, and are not the universal first choice. The best comparison among medication, psychotherapy and combined care depends on the disorder, severity, treatment studied and person. For specific phobias, exposure is a central approach. Check the lecture for the specific comparison your instructor emphasizes.'
  ], [
    ['Cognitive therapy','Identify and evaluate unhelpful interpretations or beliefs.'],
    ['CBT','Combine changes in thinking with practice and behavior change.'],
    ['Systematic desensitization','Graded exposure along a hierarchy paired with relaxation in its classic form.'],
    ['ERP','Face triggers while resisting rituals or other compulsive responses.']
  ], 'Contrast cognitive therapy, CBT and systematic desensitization. Explain why a single treatment ranking would be too broad.', [
    ['A phobia treatment pairs practiced relaxation with gradually approaching feared cues. Which approach is this?', 'Systematic desensitization', ['Psychodynamic interpretation','Projective assessment','Relationship-focused coping'], 'The classic approach pairs a graded hierarchy of feared cues with relaxation.'],
    ['A person touches a feared surface and practices finishing the session without their ritual. What is this?', 'Exposure and response prevention', ['Cognitive testing alone','Reassurance seeking','Free association'], 'ERP targets the feared trigger and blocks the compulsive response.'],
    ['Which statement about treatment effectiveness is most accurate?', 'Effectiveness depends on the condition and the specific intervention', ['Medication is always superior to psychotherapy','Combined care always outperforms every single treatment','All anxiety-related conditions respond equally to the same method'], 'Comparisons depend on the disorder, treatment and outcome measured.']
  ], [nimh('Anxiety disorders','anxiety-disorders'),nimh('Psychotherapies','psychotherapies'),nimh('Medications','mental-health-medications')]);

  clinical('mood', 'Depression, bipolar disorders and mood episodes', [
    'Major depressive disorder (MDD) involves sustained depressed mood and/or loss of interest or pleasure, along with other symptoms such as changes in sleep, appetite, energy, concentration or movement and feelings of worthlessness. A major depressive episode generally lasts at least two weeks and affects functioning. Persistent depressive disorder (dysthymia) emphasizes a long-lasting depressive pattern, typically at least two years in adults. Severity can vary and major episodes can also occur in a persistent course.',
    'Mania involves a distinct period of elevated, expansive or irritable mood and increased energy or activity, with examples such as reduced need for sleep, racing thoughts and risky decisions. It is severe enough to cause marked impairment, require hospitalization or involve psychosis. Hypomania is a noticeable change with lower severity and no marked impairment, hospitalization or psychosis by definition.',
    'Bipolar I requires a history of mania. Depression is common but is not required for Bipolar I. Bipolar II involves both hypomania and major depression, with no history of full mania. Cyclothymic disorder involves recurrent subthreshold hypomanic and depressive symptoms over an extended period. Seasonal affective disorder (SAD) describes recurrent mood episodes following a seasonal pattern, often depression in fall and winter.',
    'Mood disorders can involve genetic vulnerability, circadian rhythm and sleep, life stress, cognitive patterns and other biological influences. Risk factors differ by disorder and person. The diathesis–stress model helps organize how vulnerability and stress interact.'
  ], [
    ['MDD','A major depressive episode features depressed mood or loss of interest plus other symptoms and impairment.'],
    ['Persistent depressive disorder','A chronic depressive course, historically called dysthymia.'],
    ['Bipolar I versus II','I includes mania. II includes hypomania and major depression without mania.'],
    ['Cyclothymic disorder','Persistent fluctuations involving hypomanic and depressive symptoms below full episode thresholds.'],
    ['SAD','Recurring mood episodes with a seasonal pattern.']
  ], 'Distinguish an episode from a longer-term diagnosis. Explain how mania, hypomania and depression differentiate the bipolar diagnoses.', [
    ['Which history is sufficient to distinguish Bipolar I from Bipolar II in the review comparison?', 'A full manic episode', ['A major depressive episode by itself','A hypomanic episode by itself','Depressive episodes occurring in winter'], 'A full manic episode distinguishes Bipolar I. Bipolar II has hypomania and major depression without mania.'],
    ['Which feature points to mania over hypomania?', 'Marked functional impairment or need for hospitalization', ['A noticeable change in energy','A period of elevated mood','Less sleep accompanied by greater energy'], 'Both can involve higher energy and reduced sleep. Severity and functional consequences distinguish them.'],
    ['What is the main difference highlighted by dysthymia versus a major depressive episode?', 'A prolonged depressive course versus a defined symptom episode', ['Dysthymia always includes hypomania','Major depressive episodes occur only in winter','Dysthymia requires a full manic episode first'], 'The persistent diagnosis emphasizes chronicity, and the episode emphasizes a defined symptom pattern.'],
    ['Which description best matches cyclothymic disorder?', 'A long course of recurring mood symptoms below full episode thresholds', ['A single episode of depression after bereavement','A first episode of mania with psychosis','A phobia that appears every winter'], 'The hallmark is recurring subthreshold swings over an extended period.']
  ], [nimh('Depression','depression'),nimh('Bipolar disorder','bipolar-disorder'),nimh('Seasonal affective disorder','seasonal-affective-disorder')]);

  clinical('mood-therapy', 'Psychotherapy for mood disorders and Seligman’s ABCDE', [
    'Psychoanalytic or psychodynamic accounts explore unconscious conflict, loss and patterns in relationships. Humanistic care emphasizes empathy, acceptance and the person’s experience of growth. Behavioral activation targets withdrawal by rebuilding activity and opportunities for positive reinforcement. CBT addresses both thought patterns and behavior.',
    'Seligman’s ABCDE sequence is Adversity, Belief, Consequence, Disputation and Energization. The adversity is the event. The belief is the interpretation. The consequence includes resulting feelings and actions. Disputation checks the original belief against evidence and alternatives. Energization refers to the change that follows successful disputation.',
    'For example, a poor quiz grade is adversity. “I can never improve” is the belief. Discouragement and avoidance are consequences. Looking at prior improvements and identifying specific errors disputes the belief. Renewed motivation to revise is energization. Structured therapies such as CBT and behavioral activation have evidence for depression. Psychotherapy can complement medical treatment, including in bipolar disorder.'
  ], [
    ['Behavioral activation','Plan meaningful activity to counter withdrawal and restore access to reinforcement.'],
    ['ABCDE','Adversity, Belief, Consequence, Disputation, Energization.'],
    ['Disputation','Test a pessimistic belief using evidence and plausible alternative interpretations.']
  ], 'Walk through ABCDE with a new example and contrast the therapeutic approaches to the same depressive symptoms.', [
    ['In ABCDE, checking evidence for “One bad quiz means I will always fail” belongs to which step?', 'Disputation', ['Adversity','Consequence','Energization'], 'Disputation evaluates the belief rather than changing the original event.'],
    ['A therapist helps a client schedule meaningful activities after withdrawing for months. Which approach fits most directly?', 'Behavioral activation', ['Psychosexual stage interpretation','Projective testing','Bystander training'], 'Behavioral activation rebuilds activity and reinforcement to address withdrawal.'],
    ['Which approach combines evaluating a negative prediction with testing it by changing behavior?', 'Cognitive-behavioral therapy', ['Unstructured direct observation','Classical psychoanalysis','Trait factor analysis'], 'CBT connects beliefs and behavior and can use behavioral experiments.']
  ], [nimh('Depression','depression'),nimh('Psychotherapies','psychotherapies')]);

  clinical('mood-medication', 'Mood medications and electroconvulsive therapy', [
    'Antidepressant families include SSRIs, which inhibit serotonin reuptake, and SNRIs, which inhibit serotonin and norepinephrine reuptake. Tricyclics affect reuptake and several other receptor systems. MAO inhibitors slow the breakdown of monoamines. Effects on transmitter signaling are useful mechanism comparisons. They do not imply depression is explained by a single neurotransmitter level.',
    'Bipolar disorder is generally treated with mood stabilizers such as lithium or some anticonvulsants, and certain atypical antipsychotics. These medications can act through multiple pathways. Treating bipolar depression differs from treating unipolar depression. These are exam concepts, and the choice of medication is a clinical decision.',
    'Electroconvulsive therapy (ECT) uses a controlled electrical stimulus under anesthesia to induce a brief seizure in a clinical setting. It can be considered for severe depression, including some situations needing a rapid response or where other treatment has failed. Deep brain stimulation is a different technique.'
  ], [
    ['SSRI versus SNRI','Selective serotonin reuptake inhibition versus serotonin and norepinephrine reuptake inhibition.'],
    ['Mood stabilizer','Medication used to manage episodes or reduce recurrence in bipolar disorders.'],
    ['ECT','A clinically supervised procedure that induces a brief seizure under anesthesia.']
  ], 'Compare the transmitter effects of SSRIs and SNRIs, distinguish bipolar medication categories, and explain when ECT may be used.', [
    ['Which mechanism distinguishes an SNRI from a typical SSRI?', 'Reuptake inhibition also targets norepinephrine', ['It blocks all dopamine production','It inhibits only acetylcholine breakdown','It works by inducing a brief controlled seizure'], 'Both affect serotonin reuptake. SNRIs also affect norepinephrine reuptake.'],
    ['Which description identifies ECT?', 'A controlled electrical stimulus under anesthesia induces a brief seizure', ['A real-time display helps someone regulate a signal','Implanted electrodes deliver ongoing stimulation to a target','Repeated magnetic pulses are delivered without inducing a seizure in standard treatment'], 'A controlled therapeutic seizure distinguishes ECT from biofeedback, DBS and standard rTMS.'],
    ['Which medication class is central to managing bipolar mood episodes and recurrence?', 'Mood stabilizers', ['Benzodiazepines as the only long-term strategy','Stimulants as first-line treatment for mood episodes','Antibiotics that act on serotonin reuptake'], 'Mood stabilizers and some atypical antipsychotics are commonly used for bipolar disorder.']
  ], [nimh('Medications','mental-health-medications'),nimh('Bipolar disorder','bipolar-disorder'),stimulation]);

  clinical('personality-disorders', 'Personality disorders and psychopathy', [
    'Personality disorders involve enduring patterns that depart from cultural expectations, are pervasive across situations, are inflexible, cause significant distress or impairment, and have a stable course traceable to adolescence or early adulthood. This is a provisional way to organize five features from standard criteria. Match the instructor’s five labels when the slides are available. Patterns can affect cognition, emotion, relationships and impulse control.',
    'Narcissistic personality disorder emphasizes grandiosity, need for admiration and impaired empathy. Antisocial personality disorder (ASPD) emphasizes persistent disregard for others’ rights, such as deceitfulness, irresponsibility and limited remorse. Borderline personality disorder (BPD) emphasizes instability of relationships, self-image and emotions, along with impulsivity and fear of abandonment.',
    'Psychopathy is a partly overlapping construct with interpersonal and affective traits such as manipulativeness, callousness, shallow affect and lack of remorse, along with behavioral features. ASPD is a formal diagnosis with greater emphasis on a persistent pattern of behavior. Psychopathy and ASPD do not identify exactly the same people.',
    'Treatment outcomes vary by condition and person. Structured psychotherapy can help, particularly evidence-based treatments such as dialectical behavior therapy for BPD. Treatment can target functioning, safety and distress, and medication can address selected symptoms or co-occurring conditions.'
  ], [
    ['Narcissistic personality disorder','Pattern emphasizing grandiosity, need for admiration and impaired empathy.'],
    ['Antisocial personality disorder','Enduring disregard for and violation of others’ rights.'],
    ['Borderline personality disorder','Instability in relationships, identity and emotion, often with impulsivity.'],
    ['Psychopathy','Construct combining callous interpersonal and affective traits with behavioral features.']
  ], 'Compare the three course examples and distinguish ASPD from psychopathy. Explain why treatment effectiveness varies.', [
    ['Which pair correctly contrasts patterns emphasized by NPD and BPD?', 'Grandiosity and need for admiration versus instability and abandonment fears', ['Subthreshold depression versus full mania','Unexpected panic versus an object-specific fear','Hallucinations versus loss of emotional expression'], 'NPD and BPD involve different patterns, even if relationship difficulties can occur in both.'],
    ['Which trait helps distinguish the psychopathy construct from focusing on rule violations alone?', 'Callousness and shallow emotional response', ['Recurrent unexpected panic','Intrusive trauma memories','Persistent worry across unrelated domains'], 'Psychopathy emphasizes interpersonal and affective features as well as behavior.'],
    ['Which claim about treatment is best supported?', 'Structured psychotherapy can improve outcomes for some personality disorders', ['All personality disorders have identical treatment outcomes','A single medication cures the underlying pattern','No personality pattern can change after adolescence'], 'Treatment and outcomes are condition-specific. BPD has evidence for structured psychotherapy.']
  ], [dsm,nimh('Borderline personality disorder','borderline-personality-disorder')]);

  clinical('psychosis', 'Psychosis and schizophrenia symptoms', [
    'Psychosis involves impaired contact with reality and may occur in multiple disorders. Schizophrenia is a disorder in which psychotic symptoms can occur together with disorganized thinking and changes in motivation, expression or cognition. A delusion is a firmly held false belief resistant to contrary evidence, interpreted in cultural context. A hallucination is a perception-like experience without a corresponding external stimulus.',
    'Positive symptoms add or distort experiences or behavior: delusions, hallucinations and disorganization. Negative symptoms involve reductions in typical function, such as diminished emotional expression, reduced speech, avolition and lower social engagement or pleasure. Cognitive difficulties can affect attention, memory and executive function.',
    'Examples of delusion themes include persecution (belief one is being targeted), grandeur (unfounded special powers or status), reference (ordinary events are directed specifically at oneself), and control (outside forces control one’s actions or thoughts). Historical DSM-IV subtypes were paranoid (prominent delusions or hallucinations), disorganized (prominent disorganized speech or behavior and flat or inappropriate affect), catatonic (prominent motor disturbance), undifferentiated (did not fit the other active subtypes), and residual (earlier active symptoms with persisting attenuated or negative symptoms). The DSM-5 removed these subtypes. The review asks for subtypes, so learn the historical labels and check which labels the instructor uses.'
  ], [
    ['Delusion versus hallucination','A belief resistant to contrary evidence versus a perception without a corresponding external stimulus.'],
    ['Positive symptoms','Added or distorted experiences or behaviors such as delusions and hallucinations.'],
    ['Negative symptoms','Reduced typical functions such as motivation, speech or emotional expression.'],
    ['Delusion of reference','Assign personal significance to events that are not actually about the person.']
  ], 'Classify several examples as delusions, hallucinations or negative symptoms and identify the historical status of subtypes.', [
    ['Someone believes a routine news broadcast is sending a private message to them. Which example fits?', 'Delusion of reference', ['Auditory hallucination','Diminished emotion','Compulsive checking'], 'The broadcast exists. The unsupported belief is that its ordinary content refers specifically to them.'],
    ['Which is a negative symptom?', 'Marked reduction in motivation to initiate ordinary tasks', ['Hearing a voice without an external source','Believing strangers are monitoring one’s thoughts','Speaking through grossly disorganized associations'], 'Avolition is reduced motivation. Hallucinations and delusions are positive symptoms.'],
    ['What is the status of paranoid and disorganized schizophrenia subtypes?', 'They are historical DSM-IV categories removed in DSM-5', ['They are required qualifiers for every current DSM diagnosis','They are two names for bipolar mood episodes','They are alternatives to the positive and negative symptom distinction'], 'The review asks about subtypes, but the current DSM uses symptom profiles rather than those older subtype diagnoses.']
  ], [nimh('Schizophrenia','schizophrenia'),{title:'APA · Changes from DSM-IV-TR to DSM-5',url:'https://www.psychiatry.org/File%20Library/Psychiatrists/Practice/DSM/APA_DSM_Changes_from_DSM-IV-TR_-to_DSM-5.pdf'}]);

  clinical('schizophrenia-treatment', 'Schizophrenia risk, medication and psychosocial care', [
    'Schizophrenia risk is multifactorial, involving genetic liability and neurodevelopmental and environmental influences. Candidate environmental factors include some prenatal or perinatal complications and later exposures in susceptible individuals. The diathesis–stress model organizes these influences. Dopamine and other neurotransmitter systems are implicated, with effects depending on circuits and symptoms.',
    'Antipsychotics often reduce dopamine D2 signaling through receptor blockade or partial agonism. Many second-generation drugs also act on serotonin receptors. Medication often helps positive symptoms such as hallucinations and delusions, while negative and cognitive symptoms may be harder to improve. Response and side effects vary.',
    'Psychosocial treatment can support coping, daily functioning, family understanding, education or employment, and adherence to care. CBT for psychosis, family education and coordinated specialty care are examples. Medication and psychosocial care can address different needs.'
  ], [
    ['Antipsychotics','A medication class that often alters dopamine D2 signaling and may also affect serotonin receptors.'],
    ['Coordinated specialty care','Combines clinical care and recovery-oriented supports for early psychosis.']
  ], 'Explain the biopsychosocial risk model and how medication and psychosocial treatment can serve different goals.', [
    ['Which outcome is a typical relative strength of antipsychotic medication?', 'Reduction in hallucinations and delusions', ['Uniform recovery of all cognitive functions','Complete elimination of inherited risk','Direct teaching of workplace skills'], 'Positive symptoms often respond better than negative or cognitive symptoms.'],
    ['Why include psychosocial support when medication helps psychosis?', 'It can address daily functioning and recovery goals that medication alone may leave unmet', ['It establishes the genetic cause of every case','It replicates dopamine receptor blockade','It removes the need to evaluate changes in symptoms'], 'Family support, coping skills and vocational help target additional outcomes.'],
    ['Which conclusion best fits the diathesis–stress model of schizophrenia?', 'Inherited and developmental vulnerabilities can interact with environmental influences', ['A single stressful event is sufficient for all cases','A single gene is necessary and sufficient','The effects of environment and development can be ignored'], 'Multiple risk and protective factors contribute to the disorder.']
  ], [nimh('Schizophrenia','schizophrenia'),nimh('Medications','mental-health-medications')]);

  clinical('additional-disorders', 'Body dysmorphic, dissociative and somatic symptom disorders', [
    'Body dysmorphic disorder involves preoccupation with perceived appearance flaws that are slight or unnoticeable to others, often with repeated checking, comparison or grooming and significant distress or impairment.',
    'Dissociative disorders involve disruption in normally integrated memory, identity or experience. Examples are dissociative amnesia (inability to recall important autobiographical information), depersonalization/derealization disorder (detachment from self or surroundings with intact reality testing), and dissociative identity disorder (identity disruption with distinct personality states and gaps in recall).',
    'Somatic symptom disorder involves distressing physical symptoms plus excessive thoughts, emotions or behaviors related to those symptoms. Symptoms can occur alongside a medical condition. The diagnostic focus is the degree of preoccupation and impairment, with the symptoms taken seriously.'
  ], [
    ['Body dysmorphic disorder','Distressing preoccupation with a perceived appearance flaw, often with repetitive checking or comparing.'],
    ['Dissociation','Disruption in the integration of memory, identity, perception or experience.'],
    ['Somatic symptom disorder','Distressing physical symptoms accompanied by excessive symptom-related thoughts, emotions or behaviors.']
  ], 'Distinguish appearance preoccupation, dissociation and maladaptive responses to physical symptoms.', [
    ['Which example most directly fits body dysmorphic disorder?', 'Time-consuming mirror checking focused on a perceived minor facial flaw', ['Losing access to important autobiographical memories','Feeling detached from one’s surroundings with intact reality testing','Repeated unexpected panic attacks followed by fear of recurrence'], 'Appearance preoccupation and repetitive responses are central features.'],
    ['What makes somatic symptom disorder different from simply having a medical condition?', 'Excessive symptom-related thoughts, feelings or behavior accompanied by impairment or distress', ['It requires symptoms to be fabricated','Medical illness can never coexist with it','It is identified by an unusual laboratory value alone'], 'A real medical condition can coexist with excessive symptom-related preoccupation.'],
    ['Which is an example of dissociation?', 'A persistent sense of detachment from oneself', ['Marked fear of one kind of animal','Elevated mood accompanied by marked impairment','A fixed belief that a broadcaster sends personal messages'], 'Depersonalization involves detachment from oneself.']
  ], [dsm,{title:'WHO · ICD-11 clinical descriptions',url:'https://www.who.int/publications-detail-redirect/9789240077263'}]);

  clinical('care-tools', 'Evidence-based practice, therapy professions and technology', [
    'Evidence-based practice (EBP) integrates best available research, clinical expertise, and client characteristics, culture and preferences. It involves choosing and adapting care to a person and checking outcomes.',
    'Psychiatrists are physicians who can diagnose and prescribe and may provide psychotherapy. Clinical and counseling psychologists commonly provide assessment and psychotherapy. Licensed clinical social workers, counselors, and marriage and family therapists also provide therapy. Psychiatric nurse practitioners can provide psychiatric care. Prescribing authority and professional scope vary across jurisdictions and credentials.',
    'Deep brain stimulation (DBS) uses implanted electrodes to deliver electrical stimulation to a targeted brain region. It is invasive and used or studied in selected conditions. Neurofeedback displays a measured brain signal, commonly from EEG, so a person can practice changing it with feedback. It is a form of biofeedback. Evidence varies by condition and protocol.'
  ], [
    ['Evidence-based practice','Integrate research evidence, clinical expertise and the client’s characteristics, culture and preferences.'],
    ['Deep brain stimulation','Deliver electrical stimulation through surgically implanted electrodes.'],
    ['Neurofeedback','Provide feedback from a brain signal while a person practices regulation.']
  ], 'Name the three parts of EBP, contrast therapy professions and distinguish DBS from neurofeedback and ECT.', [
    ['Which decision reflects evidence-based practice?', 'Use research and clinical judgment while incorporating the client’s needs and preferences', ['Follow a study protocol irrespective of the person or condition','Base decisions solely on the clinician’s personal experience','Choose solely by availability without considering research'], 'EBP integrates evidence, expertise and client factors.'],
    ['Which example illustrates neurofeedback?', 'Display a real-time EEG signal while someone practices regulating it', ['Induce a brief seizure under anesthesia','Implant electrodes to stimulate a target region','Administer an inventory and score it against norms'], 'Neurofeedback uses a brain signal as information for learning self-regulation.'],
    ['Which procedure requires surgical implantation of electrodes?', 'Deep brain stimulation', ['Neurofeedback','Systematic desensitization','Electroconvulsive therapy'], 'DBS uses electrodes implanted at a brain target.']
  ], [stimulation,nimh('Psychotherapies','psychotherapies')]);
})();
