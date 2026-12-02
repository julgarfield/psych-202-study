/* Original study notes for the assigned Cacioppo, Freberg & Cacioppo text. */
(() => {
  'use strict';

  const lessons = new Map(Exam4Content.lessons.map(lesson => [lesson.id, lesson]));
  const integrate = (id, pages, body, terms, practice) => {
    const lesson = lessons.get('final-' + id);
    const source = 'Discovering Psychology (Cengage, 2022) · ' + pages;
    lesson.textbookNotes = {body, source};
    if (lesson.kind === 'lecture') lesson.kind = 'combined';
    if (lesson.kind === 'provisional') lesson.kind = 'review-textbook';
    lesson.terms.push(...terms.map(([term, definition]) => ({term, definition})));
    lesson.questions.push(...practice.map(([prompt, answer, alternatives, explanation], index) => ({
      id: lesson.id + '-text-q' + (index + 1),
      prompt, choices: [answer, ...alternatives], correct: 0, explanation, kind: 'textbook', source
    })));
  };

  integrate('dilemma', '§13-10, pp. 535–538', [
    'Cooperation combines effort toward a shared goal. Competition arises when access to resources is limited. Signals of dominance or submission can reduce costly fights within animal groups. Human specialization also makes cooperation valuable. Strong loyalty to one’s group can support coordination inside it while increasing competition outside it.',
    'The textbook uses prison years, where a lower number is better. Mutual silence gives each prisoner one year, mutual confession gives each ten years, and one-sided confession gives the confessor freedom and the silent partner twenty years. The textbook and class matrices have the same incentive structure. In repeated play, tit-for-tat starts cooperatively, responds to defection and resumes cooperation when the partner does.',
    'In Kurzban and Houser’s token-sharing study, about 17% contributed regardless of others, 20% did not contribute, and 63% cooperated conditionally. These are results from one sample. Even a minority that contributes first can draw out cooperation from reciprocators. Prior contributions also provide information about a partner’s reputation. Participants from different countries cooperated less in one study, particularly when the countries differed on individualism versus collectivism. Capuchins sometimes refused a cucumber when a partner received a grape for the same exchange, an example of sensitivity to unequal rewards.'
  ], [
    ['Conditional reciprocator','Someone whose cooperation depends on others’ behavior.'],
    ['Free rider','Someone who takes the benefits of a group’s cooperation without contributing.']
  ], [
    ['In the textbook matrix, your partner remains silent. Which move gives you the shortest individual sentence?', 'Confess and go free', ['Stay silent and serve one year', 'Confess and serve ten years', 'Stay silent and serve twenty years'], 'A lone confessor goes free. If both confess, each serves ten years, which is worse for both than a year each.'],
    ['Why can a small number of unconditional contributors change a token-sharing group’s outcome?', 'They prompt conditional cooperators to share', ['Their contributions make retaliation impossible', 'The game automatically converts free riders into contributors', 'They remove the scarcity that makes sharing costly'], 'Most participants in the cited study were conditional reciprocators, so early cooperation could change how others responded.']
  ]);

  integrate('altruism', '§13-10, pp. 538–539', [
    'If costly helping benefits the group, a free rider can gain the benefit without paying the cost and may be more likely to reproduce. That is the difficulty with explaining altruism through group advantage alone. The textbook adds Japanese macaques preferentially defending close relatives as a kin-selection example and discusses costly punishment as a possible constraint on selfishness.',
    'The textbook also describes psychological altruism, deliberate efforts to help that can be learned through culture. A stranger risking time or safety to help an unrelated person illustrates why kinship and direct repayment are insufficient to account for every example. For the review sheet’s three explanations, use the lecture’s personal benefit, inclusive fitness and reciprocal altruism examples.'
  ], [
    ['Psychological altruism','Deliberate helping that can be shaped by learning and culture.']
  ], [
    ['Why does a benefit to the group leave an evolutionary question about costly helping?', 'Nonhelpers may receive the benefit while avoiding the cost', ['A group benefit automatically increases genetic relatedness', 'Helping within a group can never improve survival', 'All members receive the same reproductive benefit by definition'], 'A group can benefit from cooperation even when an individual free rider gains an advantage over contributors.']
  ]);

  integrate('bystanders', '§§13-10–13-11, pp. 538–539, 543', [
    'In the smoke-room study, nearly 80% of participants tested alone reported smoke within six minutes, compared with about 40% in the three-participant condition as reported in the textbook. People can underestimate urgency when others appear calm, worry about making a public mistake, or assume someone else has acted. Identifying one person to help makes responsibility less ambiguous.',
    'Group size interacts with context. Levine and colleagues’ observations of public conflicts found that intervention could be more common with more bystanders. Friends of the people in conflict often intervened. Smoke in a lab and a visible conflict among acquaintances differ in urgency, familiarity and social expectations. The studies show why group size alone is a poor rule for predicting a specific case.'
  ], [
    ['Audience inhibition','Holding back because intervening could be embarrassing if the situation has been misread.']
  ], [
    ['Two students see smoke, watch each other stay calm, and conclude it is harmless. Which process best explains that conclusion?', 'They interpreted inaction as evidence of safety', ['They knew someone else had called for help', 'They were calculating a future favor', 'They perceived a clear emergency but disliked the victim'], 'The students used social cues to interpret an ambiguous event. Diffusion of responsibility concerns who should act once help seems necessary.'],
    ['What is the best synthesis of smoke-room research and observations of public fights?', 'Group size interacts with relationships and threat clarity', ['Larger groups always split responsibility and prevent help', 'A public fight has the same ambiguity as slowly appearing smoke', 'Only the most qualified bystander ever intervenes'], 'Some real conflicts are clearer and involve people known to the witnesses, so the direction of the group-size effect can differ from the lab result.']
  ]);

  integrate('aggression', '§13-11, pp. 539–541', [
    'Aggression involves an intent to harm. Instrumental describes what the person expects to gain. Relational describes the target of harm, such as someone’s reputation or friendships. A rumor can be both instrumental and relational. Self-defense, indirect resistance and aggression toward offspring are other contexts discussed in the textbook.',
    'The human prenatal androgen study compared preschool children with same-sex siblings and found more physical aggression after higher prenatal exposure. This is separate from the lecture’s rodent fetal-position example. Adult testosterone findings include associations with dominance, threat sensitivity and aggression that vary with context. In the textbook, low serotonin is linked to aggression and weaker impulse control, and alcohol can impair inhibition.',
    'Selective breeding, twin studies and adoption studies support biological contributions. In studies of childhood maltreatment, outcomes differed across genetic variants even at comparable adversity. Lower frontal activity showed up especially in one group of convicted offenders without recorded early adversity. These are group findings. They support multiple pathways rather than a single gene, hormone or brain measure that identifies aggressive individuals.'
  ], [
    ['Disinhibition','Reduced restraint over a response that would ordinarily be suppressed.']
  ], [
    ['Which study goes beyond the lecture’s comparison of different positions in a mouse litter?', 'Comparing preschool play in siblings with different prenatal exposures', ['Comparing 0M and 2M female mice in an intruder test', 'Measuring noise-blast choices after striking a punching bag', 'Counting smoke reports from participants in groups'], 'The human sibling comparison addresses prenatal androgen exposure with a different sample and outcome.'],
    ['What would illustrate a gene–environment interaction in aggression research?', 'Maltreatment predicts aggression differently across variants', ['Maltreatment levels differ between two unrelated samples', 'The same genetic variant produces the same outcome at every exposure level', 'Variant frequency differs by region while aggression is never measured'], 'An interaction means the association with one variable depends on the level of the other.']
  ]);

  integrate('learning-aggression', '§13-11, pp. 541–542', [
    'Children in the Bobo doll experiments sometimes copied distinctive words as well as actions. That specificity supports acquisition through observation. Family exposure can include witnessing aggression between caregivers. Studies linking aggression to discipline or media exposure measure other experiences and are vulnerable to selection and confounding. Use Bandura to explain the experimental contrast and Lee to explain a prospective association.'
  ], [], [
    ['Why is copying an adult model’s unusual words and actions informative in the Bobo doll study?', 'It links the responses to specific modeled acts', ['It establishes that home discipline caused the behavior', 'It shows the children had been rewarded for each response', 'It rules out an effect of the setting on performance'], 'Matching distinctive details supports observational learning rather than a mere general increase in activity.']
  ]);

  integrate('catharsis', '§13-11, pp. 542–546', [
    'The textbook contrasts aggressive venting with interventions that change social conditions. Repeated contact and expectations of future interaction can favor more constructive competition between groups. CCTV observations show that peers sometimes stop ongoing fights. These mechanisms change cues, incentives or norms. The Bushman study instead tests whether rehearsing anger while hitting an object reduces later aggression.'
  ], [], [
    ['Which scenario tests a social-context explanation of reduced aggression?', 'Expected future contact leads groups to compete less aggressively', ['A person ruminates about an insult while punching a bag', 'A stressed participant shows temporarily elevated heart rate', 'A child imitates an adult’s attack on a toy'], 'Anticipated repeated contact changes the consequences of escalating a conflict.']
  ]);

  integrate('gas', '§16-1, pp. 638–645', [
    'Brief challenges, chronic conditions, and chains of events have different time courses. Cannon studied emergency fight-or-flight responses. Selye studied how prolonged demands affected animals’ capacity to keep responding. In his model, resistance means continuing to function while adapting to the demand, and exhaustion can occur when severe demands persist. Acute arousal can improve readiness. A person can recover without passing through all three stages.',
    'Disasters, major life transitions and everyday hassles can all contribute to stress. The Holmes–Rahe Social Readjustment Rating Scale weights events by how much adjustment they typically require, including events people welcome. The same change can affect people differently, and daily hassles can predict stress symptoms even after accounting for major events.'
  ], [
    ['Daily hassles','Frequent minor demands that can add to stress even in the absence of a major crisis.']
  ], [
    ['One student has no recent major life change but faces daily delays, noise and scheduling conflicts. What does the textbook predict?', 'Cumulative hassles can add to stress symptoms', ['Only a major life event can raise stress', 'The hassles imply the student is in the exhaustion stage', 'Stress should match the life-event ranking exactly'], 'Daily hassles can predict stress independently of ratings for major changes.']
  ]);

  integrate('sam-hpa', '§16-2, pp. 645–649', [
    'Sensory information can reach threat-processing circuits through fast routes while slower cortical processing identifies a cue in context. In Fig. 16.3, disrupting the amygdala affected rats’ learned freezing to a tone paired with shock. This illustrates a contribution to learned fear, alongside other brain systems involved in judgment and response.',
    'In the faster SAM response, sympathetic signals reach the adrenal medulla, which releases epinephrine and norepinephrine. The hypothalamus and pituitary signal the adrenal cortex in the slower HPA response, which releases cortisol to help make energy available. The pathways can overlap in time. Cortisol feeds back to limit further HPA activity, with the hippocampus among the structures involved. Cortisol also follows a daily rhythm independent of an acute threat.',
    'Long-term excess glucocorticoid exposure has been associated with memory and hippocampal changes. Animal experiments and Cushing syndrome observations give different kinds of evidence. In PTSD, a smaller hippocampus could contribute to vulnerability, follow prolonged stress, or both. The Disorders chapter gives more weight to the vulnerability explanation.'
  ], [
    ['HPA negative feedback','Rising cortisol produces signals that restrain further activation of the HPA axis.']
  ], [
    ['In the feedback model, what tends to happen when the brain detects sufficiently high cortisol?', 'Signals restrain further HPA activation', ['The adrenal medulla releases additional cortisol', 'The pituitary switches cortisol production to epinephrine', 'The amygdala becomes unnecessary for learning fear'], 'Negative feedback can reduce further hormone release after the initial mobilization.'],
    ['A scanner shows a smaller hippocampus in a trauma-exposed group with PTSD. Which question remains open?', 'Whether the difference preceded PTSD, followed it, or both', ['Whether cortisol has a normal time-of-day pattern', 'Whether the SAM and HPA pathways use different chemical messengers', 'Whether the hippocampus is part of the nervous system'], 'A group comparison after diagnosis cannot establish the direction of the association.']
  ]);

  integrate('status-heart', '§§16-2–16-3, pp. 649–652', [
    'Occupational grade in the Whitehall civil-service studies was associated with health. People’s perceived status also supplies information beyond income alone. Lower control at work, higher exposure to hazards, limited access to care and differences in social support are plausible contributors. The primate cortisol findings have their own comparison groups and depend on conditions.',
    'Hostility can encourage conflict and reduce the support available during stress. In a mental stress study, blood vessels temporarily became less able to dilate after the task. Another association linked heightened blood pressure under stress to later hypertension. The vascular study in the TED talk compares appraisals under a different design.'
  ], [], [
    ['What can occupational rank tell us in a stress-and-health study?', 'It can reflect both material resources and perceived control', ['It directly measures resting cortisol for each employee', 'It proves that salary alone determines health', 'It automatically separates objective from subjective status'], 'Rank can covary with many exposures and resources, so an occupational gradient does not establish one mechanism.']
  ]);

  integrate('appraisal', '§§16-1, 16-4, pp. 643–645, 656–659', [
    'Primary appraisal addresses what is at stake, including harm or threat. Secondary appraisal evaluates coping resources and available actions. Changing a schedule addresses a controllable demand. Reappraising an irreversible loss serves a different goal. Both can occur in the same situation as people learn what they can and cannot influence.',
    'Problem-focused coping addresses the demand, emotion-focused coping regulates the emotional response, and relationship-focused coping protects or repairs a relationship. Classify the behavior by its purpose. Talking to a friend can help someone change a plan, feel calmer or repair an argument. The textbook gives examples of both helpful and unhelpful uses of each approach, including escape from a problem and blaming someone during relationship strain. Neuroticism can relate to different choices at work and in close relationships.'
  ], [], [
    ['Two students seek support after a conflict. One wants a schedule that prevents the problem. The other wants to rebuild trust. How do their goals differ?', 'The first is problem-focused and the second is relationship-focused', ['Both are necessarily emotion-focused because they talk about stress', 'The first is relationship-focused and the second is problem-focused', 'The first uses secondary appraisal and the second cannot be coping'], 'Changing the demand differs from maintaining or repairing a relationship.']
  ]);

  integrate('body-social', '§§16-2, 16-4, pp. 649, 657–658', [
    'Tend-and-befriend describes soothing or protecting others and seeking supportive connections under stress. Oxytocin is one proposed contributor. One experiment found increased caretaking motivation following stress in the women studied but not the men. Group averages are compatible with individuals of any gender using social support or defensive responses.',
    'The textbook’s support examples include emotional sharing, practical help and a sense of meaning. A study of isolated stockbrokers found lower blood-pressure reactivity after pet adoption. Exercise during cardiac rehabilitation was associated with better outcomes in the high-stress subgroup that showed the most physical improvement. These examples use different outcomes and designs from the TED talk’s laboratory reappraisal study.'
  ], [
    ['Tend-and-befriend','A proposed stress response centered on caregiving and seeking social connection.']
  ], [
    ['Which behavior best illustrates tend-and-befriend during an emergency?', 'Comforting a child and seeking support from neighbors', ['Avoiding familiar people until arousal fades', 'Rehearsing a grievance while striking an object', 'Privately counting possible causes of the emergency'], 'Caregiving and affiliation are the defining features of this proposed response.']
  ]);

  integrate('stress-health', '§§16-1–16-3, pp. 644–656', [
    'Children exposed prenatally to the 9/11 attacks were studied along with their mothers. Associations included differences in cortisol and later differences in reactivity or behavior in some exposed families. Prenatal physiology and postnatal caregiving are different possible channels. In rhesus monkeys, peer or surrogate rearing was associated with higher expression of some inflammatory genes and lower expression of some genes involved in defense. This is evidence about regulation, with limits on generalization to people.',
    'Brief stress can enhance some immune functions. Long-lasting demands can suppress or dysregulate defenses while increasing aspects of inflammation. Hormones affect the activity of lymphocytes, and social stressors with low control can predict larger effects. Stress can alter susceptibility and healing. Exposure to a pathogen is a separate factor in infection.',
    'Daily cortisol normally rises around waking and declines later. Stress, disrupted sleep and changes in mood or appetite can influence one another. In the textbook’s sleep study, the shorter and longer sleep conditions differed more in the mix of fat and lean mass lost than in total weight lost. In the Walton and Cohen belonging study, a brief reappraisal intervention improved some academic and health outcomes in the Black students in the sample, with little effect in the White students. Context and the comparison groups matter when interpreting intervention effects.'
  ], [
    ['Lymphocyte','A type of immune cell whose activity can be influenced by prolonged stress responses.'],
    ['Allostatic load','Cumulative physiological costs of repeated adaptation to demands.']
  ], [
    ['What did the textbook’s restricted-sleep versus longer-sleep comparison illustrate?', 'Similar weight loss can conceal different changes in composition', ['Short sleep necessarily causes a greater loss of total weight', 'The conditions produced identical fat and lean mass changes', 'Appetite and sleep do not interact'], 'Participants lost similar amounts overall, but the longer-sleep condition lost more fat and less lean mass.'],
    ['Which result would best fit the distinction between short and prolonged stress?', 'Short stress enhances a response, while chronic stress impairs defense', ['Every immune measure changes in the same direction regardless of duration', 'Immune function depends only on whether a stressor is physical', 'A stress response produces an infection without pathogen exposure'], 'Short-term mobilization can be adaptive, while persistent demands can impair defense and alter inflammation.']
  ]);

  integrate('positive', '§§16-4, 16-6, pp. 659–660, 672–684', [
    'Positive psychology applies research methods to positive experiences, individual strengths and institutions that support functioning. PERMA represents positive emotion, engagement, relationships, meaning and accomplishment. Hedonic well-being emphasizes pleasure. Eudaimonic well-being emphasizes purpose or self-realization. The pleasant life involves savoring experience, the good life involves using strengths and becoming engaged, and the meaningful life involves contributing to something larger than oneself.',
    'Clear goals, prompt feedback and a fit between challenge and skill can support flow. People can experience pleasure, engagement and meaning in the same activity. Happiness studies can measure daily affect, evaluations of life, and meaning separately. Studies of relationships, income and parenting illustrate how conclusions depend on which outcome is measured and how social context is handled.',
    'Hardiness combines commitment, a sense of control and viewing changes as challenges. Academic hardiness predicted fewer health complaints in the cited sample. Resilience can mean maintaining functioning during adversity. Gradual recovery after a period of difficulty, delayed difficulty and chronic distress are other trajectories. Posttraumatic growth describes positive change that can coexist with distress. Hope includes motivation and ways to pursue a goal, while optimism concerns expectations about the future. Fair rules, care, respect and shared purpose can support well-being at the institutional level.'
  ], [
    ['PERMA','Positive emotion, engagement, relationships, meaning and accomplishment.'],
    ['Hardiness','Commitment, perceived control and interpreting change as a challenge.'],
    ['Eudaimonic well-being','Well-being grounded in meaning, strengths or self-realization.']
  ], [
    ['A musician becomes absorbed in a challenging piece. A volunteer feels useful to a cause. Which pair fits the textbook’s three routes?', 'Good life and meaningful life', ['Pleasant life and good life', 'Meaningful life and pleasant life', 'Pleasant life and meaningful life'], 'Absorption in using strengths illustrates the good life. Contributing to a larger purpose illustrates the meaningful life.'],
    ['A person functions steadily during adversity, while another improves after months of disruption. What distinction is illustrated?', 'Stable functioning versus gradual recovery', ['Delayed distress versus chronic distress', 'Optimism versus positive affect', 'Hedonic versus eudaimonic appraisal'], 'The textbook’s trajectory figure distinguishes relatively stable functioning from improvement after disruption.']
  ]);

  integrate('freud', '§§12-1–12-2, pp. 457–464', [
    'Personality describes a person’s characteristic patterns of thought, feeling and behavior. In Forer’s demonstration, people endorsed a generic personality report as an individual match. Broad or flattering statements can feel personal even when everyone reads the same report. A feeling of accuracy is weak evidence that a test distinguishes people.',
    'Freud’s structures address different functions from his levels of awareness. The id is unconscious in the model, while aspects of ego and superego can fall inside or outside awareness. An internalized rule does not have to be consciously entertained to affect behavior in Freud’s account. Use the structure model to ask what is doing the work and the awareness model to ask what can be brought to mind.'
  ], [
    ['Forer effect','Accepting an adaptable, general personality description as an accurate profile of oneself.']
  ], [
    ['A group rates identical personalized-looking reports highly. What evidence would better support a test’s validity?', 'Scores predict behavior relevant to the assessment', ['Participants recognize at least one flattering phrase', 'The reports contain equal numbers of positive and negative words', 'The participants receive the same number of statements'], 'Perceived individual fit is insufficient. Test the proposed interpretation against relevant evidence.']
  ]);

  integrate('defenses-stages', '§12-2, pp. 463–465', [
    'The textbook’s sublimation example redirects an impulse into an acceptable activity. Displacement changes the target, while projection attributes an impulse to somebody else. Freudian theory links defense use to reducing anxiety, with possible costs if the same response is repeated inflexibly.',
    'Contemporary research on automatic thought and defensive processes preserves some questions Freud raised. That research does not validate psychosexual stages or establish that a slip reflects an unconscious wish. Competing speech can arise during ordinary language production. Separate historical influence, testability, gender bias and evidence for treatment when evaluating the theory.'
  ], [], [
    ['Someone channels anger into supervised athletic training where it helps them improve. What Freudian defense best fits?', 'Sublimation', ['Projection', 'Reaction formation', 'Denial'], 'Sublimation redirects an impulse into a constructive or socially accepted activity.']
  ]);

  integrate('approaches', '§12-2, pp. 465–467', [
    'Adler argued that feelings of inferiority can prompt compensation or an exaggerated appearance of superiority. Birth-order predictions of broad personality traits have weak support. Jung distinguished personal from collective unconscious processes and popularized introversion and extraversion. Horney emphasized how social power and cultural expectations shape experiences attributed to gender.',
    'Skinner’s response tendencies can change when rewards and consequences change. Humanistic theorists emphasize growth. Maslow studied high-functioning individuals and peak experiences. Rogers argued that unconditional positive regard supports congruence between the experienced and ideal self. Conditional approval can encourage behavior aimed mainly at earning acceptance. Cross-reference person-centered therapy in Chapter 15.'
  ], [
    ['Conditions of worth','Standards a person feels they must meet to deserve approval or acceptance.']
  ], [
    ['Why might a person who reliably finishes chores at home become less consistent after moving out, in Skinner’s account?', 'The consequences that maintained the response changed', ['The move brings the oral stage back into awareness', 'The change in behavior proves a collective unconscious', 'Unconditional positive regard has necessarily increased'], 'Behaviorist accounts explain apparently stable tendencies through repeated contingencies and predict possible change when those contingencies change.']
  ]);

  integrate('traits', '§12-3, pp. 467–471', [
    'Allport and Odbert collected trait words, and Allport emphasized central traits that help characterize a person. Cattell used correlations to reduce trait descriptions to fewer dimensions. Factor analysis identifies groups of items whose scores tend to vary together. A statistical cluster does not by itself reveal its cause.',
    'The Big Five treat openness, conscientiousness, extraversion, agreeableness and neuroticism as continua. One person can score high on both extraversion and conscientiousness. Many people in the textbook’s example score near the middle of the extraversion distribution. Traits can predict typical behavior, with room for situational differences. Across job types, conscientiousness was associated with performance in a meta-analysis. That is a population association, not an individual verdict.',
    'Some inventories reverse-score an item that describes the low end of a trait. A high rating on a preference for solitude and a low rating on a preference for large gatherings can both contribute to a lower extraversion score once the items are oriented in the same direction.'
  ], [], [
    ['A trait measure uses one sociability item and one solitude item. Why reverse-score one before combining them?', 'To align the direction of both item scores', ['To make most respondents score near one extreme', 'To correct every self-presentation bias', 'To test whether both items cause sociability'], 'Reverse scoring aligns directions so the items can be combined meaningfully.'],
    ['A person rates near the center of extraversion and high on conscientiousness. What does this illustrate?', 'The dimensions report separate positions on continua', ['Being near the center invalidates the assessment', 'A high score in any one domain establishes a personality type', 'Conscientiousness necessarily replaces extraversion'], 'A trait profile can contain different scores across dimensions. The middle of a continuum is a valid outcome.']
  ]);

  integrate('biology', '§12-5, pp. 473–478', [
    'Temperament emerges early in patterns of mood, activity and responsiveness. Reactivity concerns timing and intensity. Effortful control concerns steering attention and inhibiting responses. In the preschool study, children selected some playmates with similar levels of positive emotion. Their positive emotion and effortful control also became more similar over time. Selection and influence can coexist, and the design leaves alternative explanations open.',
    'Identical twins raised apart showed similarities as well as differences. An estimated heritability around one-half in the cited Big Five studies concerns variation across people in those samples. It does not divide an individual’s personality into halves. Environmental influences can be shared, such as living in one neighborhood, or nonshared, such as different friends or experiences. Many genetic variants can contribute small associations, and traits can still change.',
    'Eysenck proposed an arousal contribution to trait differences. Gray’s reinforcement sensitivity account distinguishes reward approach (BAS), defense against threat (fight–flight–freeze system), and behavioral inhibition in conflict or anticipation of punishment (BIS). Candidate reward and stress pathways are research hypotheses. The textbook describes large studies that failed to find reliable Big Five signatures in brain structure. Animal examples such as repeated differences in octopus responses or selective breeding for fox tameness illustrate stable differences and context-dependent selection.'
  ], [
    ['Effortful control','Regulating attention and inhibiting a dominant response when another response is needed.'],
    ['Behavioral approach system','Gray’s reward-related system for approach behavior.']
  ], [
    ['Why do similar personalities among identical twins reared apart support a biological contribution?', 'Similarities persist across different households', ['The result eliminates differences in prenatal environments', 'The design independently assigns people’s genomes and households', 'The result means every trait is equally heritable'], 'Rearing apart weakens one shared-household explanation, while preserving other possible environmental influences.'],
    ['Someone approaches an activity because it offers a reward, whereas a second person pauses over conflicting risks and rewards. Which systems fit Gray’s framework?', 'Behavioral approach and behavioral inhibition', ['Behavioral inhibition and behavioral approach', 'Fight–flight–freeze and behavioral approach', 'Fight–flight–freeze and fight–flight–freeze'], 'BAS concerns reward approach. BIS concerns inhibition and assessment in a conflict.']
  ]);

  integrate('assessment', '§§12-4, 12-6, pp. 471–473, 478–483', [
    'Lewin’s person-by-environment view explains why a trait predicts typical behavior while a strong situation can change its expression. Bandura’s reciprocal determinism concerns feedback among personal factors, behavior and environment. Self-efficacy is confidence that one can carry out a particular action. Locus of control concerns whether outcomes generally depend on one’s actions or on external factors. Mischel’s if–then patterns describe reliable responses to particular situations even when behavior changes across situations.',
    'The MMPI uses standardized items and reference profiles. Big Five inventories estimate positions on trait dimensions. Repeated-test or interrater agreement addresses reliability. Validity concerns evidence for a proposed interpretation or use. A borderline MBTI score can cross a category boundary after a small change, and a plausible type description does not establish job-related predictive validity.',
    'Projective tests ask people to interpret ambiguous material. The Rorschach uses inkblots and requires scoring rules. Different scoring systems and uses have different evidence. Observation can add information about actual behavior, while interviews allow context and selective presentation. Self-report can be affected by social desirability and limited self-knowledge. The textbook’s digital behavior study tested agreement with a questionnaire, which is different from reading a person’s character directly. Consent, privacy, language, appropriate norms and the intended use matter.'
  ], [
    ['Self-efficacy','Belief that one can execute a specific action or meet a particular challenge.'],
    ['If–then pattern','A person’s consistent way of responding to a particular type of situation.']
  ], [
    ['A student handles disputes assertively with teammates but stays quiet around authority figures. The pattern repeats in new settings. What does this illustrate?', 'A stable if–then personality pattern', ['An unreliable self-report score', 'A change in the student’s genetic temperament', 'A uniform tendency expressed the same way everywhere'], 'The student’s responses vary by situation, while the association between situation and response is stable.'],
    ['A personality label repeats across testing sessions but is unrelated to the job behavior it is advertised to predict. What is the problem?', 'It shows consistency but lacks predictive validity for that use', ['It has predictive validity but low reliability', 'A repeated result is automatically valid for occupational screening', 'It cannot have a scoring rule if it repeats'], 'Reliability is consistency. A test needs separate evidence to support a claimed interpretation or prediction.']
  ]);

  integrate('diagnosis', '§§14-1–14-3, pp. 547–555', [
    'Rarity is insufficient to identify a disorder. Very high ability can be rare without causing distress or impairment. Norms and the meaning of an experience can depend on culture. Psychological assessment considers symptom patterns, severity, dysfunction, distress or impairment, and context. A dimensional model describes graded severity, while a categorical diagnosis sets a threshold. The approaches can coexist.',
    'The textbook uses DSM-5 from the American Psychiatric Association and also discusses the WHO’s ICD-11. ICD covers health conditions more broadly and differs from DSM in some classifications, including how personality disorders are grouped. The current DSM reference uses the DSM-5-TR label. History, observation and reported experiences inform assessment. Medical tests may help rule out other explanations rather than directly identify most psychological disorders.',
    'Comorbidity means more than one disorder occurs in the same individual. Do not sum prevalence numbers from overlapping categories. Annual prevalence and lifetime prevalence measure different time frames. In diathesis–stress accounts, vulnerability can be genetic, developmental or otherwise acquired, and adverse exposure can interact with vulnerability. Different causal paths may produce similar symptoms.'
  ], [
    ['Comorbidity','Co-occurrence of two or more disorders in the same person.'],
    ['Dimensional model','Description of characteristics in terms of degree or severity along a continuum.']
  ], [
    ['A very unusual cognitive ability causes no dysfunction or impairment. What does this example show?', 'Statistical rarity does not establish a disorder', ['A low prevalence establishes dysfunction', 'A diagnosis is unrelated to cultural context', 'A dimensional measure cannot represent unusual scores'], 'Distress, impairment and dysfunction cannot be inferred merely from a low frequency.'],
    ['Why is adding anxiety and depression prevalence a poor way to estimate how many people meet either category?', 'Some people with both would be counted twice', ['Annual prevalence always exceeds lifetime prevalence', 'The categories use the same criteria', 'A category with higher prevalence excludes all other diagnoses'], 'Comorbidity makes the overlap necessary for estimating the combined prevalence.']
  ]);

  integrate('asd', '§14-4, pp. 555–558 and ch. 15, pp. 618–621', [
    'Autism spectrum disorder involves differences in social communication and interaction as well as restricted or repetitive patterns. Responses can include strong preferences for routine, repetitive movements and either increased or decreased sensitivity to input. Language, intelligence and support needs vary considerably. Theory-of-mind performance also varies. Savant abilities may occur but are neither a required feature nor a typical assumption for any individual.',
    'Twin and family evidence supports a substantial genetic contribution, with many variants involved. The chapter’s protein-interaction network shows why several developmental pathways are plausible. Prenatal and brain-development findings concern group differences. Higher reported diagnosis rates can also reflect differences in awareness, assessment and services. Large studies do not support a link between vaccination and ASD.',
    'Applied behavior analysis measures an observable behavior and the events before and after it. A goal might be a reliable way to request a break across settings. Behavioral intervention studies report different effects for language and daily social skills. The chapter emphasizes a neurodiversity perspective and goals that support functional communication and well-being. Medication may target associated symptoms such as severe irritability and does not address the defining domains as a whole.'
  ], [
    ['Generalization in intervention','Use of a learned skill with other people or in settings beyond where it was taught.']
  ], [
    ['A child reliably requests a break during sessions and begins using the same communication at school. What outcome matters here?', 'The skill generalized beyond the original teaching setting', ['The child necessarily has a savant ability', 'The learning goal only changed the clinician’s judgments', 'One success establishes that every support need has resolved'], 'Behavioral supports evaluate whether useful skills transfer into daily life.'],
    ['Why are rising rates of ASD diagnoses insufficient to establish an equally large increase in underlying incidence?', 'Changes in assessment and access can affect diagnosis counts', ['Diagnosis rates only reflect inherited variants', 'Experiences in school are unrelated to assessment', 'A spectrum diagnosis always uses one uniform support threshold'], 'Observed counts combine underlying patterns with how services recognize and classify them.']
  ]);

  integrate('adhd', '§14-4, pp. 558–561 and ch. 15, pp. 620–623', [
    'Symptoms can lean toward inattention, hyperactivity and impulsivity, or both. Compare them with developmentally typical behavior, persistence across settings and impairment. Fidgeting alone gives little information. Twin findings support substantial heritability. Lead exposure and low birth weight are among correlated risks. Group findings on maturation and executive networks offer hypotheses rather than individual diagnostic tests. The textbook reviews evidence against sugar alone and poor parenting as causes.',
    'ADHD stimulant medications enhance dopamine and norepinephrine activity. Increasing activity in executive-control pathways can improve attention and restraint. A response to a stimulant does not establish a diagnosis. The textbook distinguishes short-term symptom relief from longer-term outcomes and highlights the difficulty of blinding participants to noticeable effects. Caregiver training, classroom behavior plans and coordination across settings address everyday functioning.'
  ], [], [
    ['What would make a teacher’s observation of frequent fidgeting more informative about ADHD?', 'The impairing symptoms persist across multiple settings', ['The student dislikes a single long assignment', 'The teacher can name a classmate who fidgets less', 'The student once drank a caffeinated beverage'], 'Clinical patterns must be assessed in context and across settings. A single behavior may be developmentally ordinary.'],
    ['Why does a short-term improvement in attention with a stimulant not settle long-term outcomes?', 'Daily functioning later differs from short-term symptom change', ['Short trials cannot measure any behavioral change', 'Medication response makes persistence across settings irrelevant', 'Improvement in one symptom requires that all future problems disappear'], 'Outcome measures and follow-up periods must match the question being asked.']
  ]);

  integrate('anxiety', '§§14-8–14-10, pp. 576–585', [
    'Fear is a response to a more immediate threat. Anxiety anticipates danger. In generalized anxiety disorder, the worry is difficult to control, spans several domains over at least six months, and may accompany tension or concentration problems. Recurring unexpected panic attacks plus lasting concern or behavior change distinguish panic disorder from a single attack. Catastrophic interpretation of a body sensation can raise arousal and intensify panic.',
    'A specific phobia concerns a particular stimulus. Preparedness, conditioning, observation and biased predictions can contribute. Avoidance can be reinforced by short-term relief. Social anxiety is focused on scrutiny or evaluation. Agoraphobia concerns situations where escape or help may be difficult, and may occur with or without panic disorder.',
    'Relief can also maintain OCD compulsions, including mental acts. The textbook describes associated frontal–striatal circuitry and genetic influences. Rituals shared by a culture do not automatically meet criteria. PTSD requires qualifying trauma and can involve intrusion, avoidance, changes in mood or cognition, and heightened reactivity. Learned responses can generalize to similar cues. Small hippocampal volume and social support findings illustrate possible contributions to vulnerability or recovery. The review sheet groups these conditions for study. The DSM places OCD and PTSD in separate diagnostic families.'
  ], [
    ['Agoraphobia','Fear of situations where escape or access to help might be difficult.'],
    ['Threat generalization','A conditioned fear response spreads to cues similar to the original cue.']
  ], [
    ['A case vignette describes persistent avoidance of buses and crowds because escape or help would be difficult. Which pattern fits best?', 'Agoraphobia', ['Social anxiety disorder', 'Body dysmorphic disorder', 'Generalized anxiety disorder'], 'Agoraphobia concerns access to escape or help across certain settings. Panic disorder can occur with it but is not required.'],
    ['In a cognitive model of panic, why can a rapidly beating heart make a panic attack worse?', 'A threatening interpretation can increase physical arousal', ['Faster heartbeat always signals the objective onset of danger', 'Noticing a physical symptom extinguishes fear immediately', 'Arousal reduces attention to any bodily sensations'], 'An alarming interpretation of arousal can create a feedback loop that intensifies the physical symptoms.'],
    ['After a traumatic event, someone reacts to new sounds similar to ones present during the event. What process fits?', 'Conditioned stimulus generalization', ['Habituation to the original event', 'An absence of cue learning', 'Response prevention'], 'Conditioned responses can extend to stimuli that resemble the original trauma cues.']
  ]);

  integrate('anxiety-treatment', 'Ch. 15, pp. 612–614, 628–631', [
    'Exposure allows a person to learn about a feared cue without their usual avoidance. Systematic desensitization is the historical method of pairing a graded hierarchy with relaxation. VR offers controlled, adjustable exposure and is a delivery method. Exposure and response prevention for OCD targets both the trigger and the usual ritual that has been reinforced by relief.',
    'Some anxiety medications are antidepressants, while benzodiazepines enhance GABA-mediated inhibition and can carry sedation and dependence risks. In the textbook’s social anxiety trial, exposure, sertraline and their combination improved functioning during treatment compared with placebo. At one year, exposure-only participants continued improving, while medication-containing groups had lost some gains after treatment ended. The chapter does not establish one best approach across every disorder or follow-up period.',
    'Prolonged exposure for PTSD addresses avoidance of the trauma memory and reminders. Cognitive processing therapy addresses inaccurate attributions such as excessive self-blame. Trauma-focused CBT combines several techniques for trauma-related symptoms. BDD can also be addressed through CBT, with attention to beliefs and repetitive appearance-related behavior.'
  ], [
    ['Cognitive processing therapy','A trauma-focused psychotherapy that examines unhelpful interpretations of the trauma, including exaggerated self-blame.']
  ], [
    ['In the social anxiety trial, the treatment groups improved during care but differed later. What limitation does this illustrate?', 'A comparison at the end of treatment may not predict which gains persist', ['Longer follow-up invalidates all initial outcomes', 'All anxiety diagnoses must respond identically to the same treatments', 'A placebo comparison proves the relative advantage of every active treatment'], 'The question of improvement during treatment is distinct from maintenance after it ends.'],
    ['A therapist and client use a graded fear hierarchy and practice relaxation with cues. Which method is being described?', 'Systematic desensitization', ['Cognitive processing therapy', 'An unstructured clinical interview', 'Cognitive restructuring alone'], 'Systematic desensitization historically combines gradual contact with feared cues and a relaxation response.']
  ]);

  integrate('mood', '§§14-6–14-7, pp. 568–576', [
    'A major depressive episode involves at least five symptoms during the same two-week period, including depressed mood or loss of interest or pleasure. Symptoms can involve appetite, sleep, energy, attention, worthlessness or thoughts of death. Ordinary sadness can be painful without meeting the full pattern. Mania involves an abnormally elevated, expansive or irritable mood with increased energy or activity, such as less need for sleep, rapid speech, grandiosity or high-risk decisions. The textbook emphasizes these core mood changes. The review lesson supplies the additional Bipolar I, Bipolar II and other mood-disorder distinctions.',
    'The learning account highlights loss of rewarding activities and perceived uncontrollability. The textbook contrasts the classic learned-helplessness interpretation with the later account in which passivity can be an initial response and experience can teach controllability. Beck’s cognitive triad is negative beliefs about self, world and future. A pessimistic explanatory style attributes adversity to internal, stable and global causes. Rumination can crowd out problem solving. Loneliness and depressive symptoms can occur independently and also influence risk.',
    'Biological and social explanations can operate together. Genetic vulnerabilities, disrupted circadian rhythms and stressful events are possible contributors. Serotonin involvement is not a complete cause. The textbook’s facial-expression comparison found greater sensitivity to subtle sadness in the MDD group, rather than a general advantage for recognizing faces. Cross-national seafood data in the bipolar discussion also cannot establish that diet caused individual differences.'
  ], [
    ['Beck’s cognitive triad','Negative beliefs about oneself, the world and the future.'],
    ['Pessimistic explanatory style','A tendency to explain setbacks with internal, lasting and broadly applicable causes.']
  ], [
    ['After one setback, someone concludes that everything they try will fail because of an unchangeable flaw in themselves. Which dimensions fit?', 'Internal, stable and global', ['External, stable and specific', 'Internal, unstable and specific', 'External, unstable and global'], 'A personal flaw is internal, unchangeable is stable, and everything they try is global.'],
    ['The MDD group identifies subtle sadness more accurately, while performance for other emotions is similar. What conclusion fits?', 'The effect concerns sensitivity to sad expressions', ['Depression improves recognition of every facial expression', 'Recognizing subtle sadness alone diagnoses MDD', 'The study establishes that extra sensitivity caused depression'], 'The measured difference was selective. Group results cannot determine the cause or diagnose individuals.']
  ]);

  integrate('mood-therapy', 'Ch. 15, pp. 609–615, 626–628', [
    'Psychoanalysis seeks insight into unconscious conflict. Free association invites thoughts as they arise. Transference refers to applying earlier relationship patterns to the therapist, and resistance is avoidance of uncomfortable material in that theoretical framework. Humanistic person-centered therapy uses empathy, reflection and unconditional positive regard to support the client’s own understanding and goals. Behavioral therapy changes learned patterns, such as scheduling meaningful activities and increasing opportunities for reinforcement.',
    'Beck’s cognitive restructuring tests a thought against evidence and generates a more accurate interpretation. Ellis’s rational emotive behavior therapy uses a more direct style of disputation. CBT combines cognitive work with changes in behavior. The ABCDE mnemonic in the review sheet fits the explanatory-style and disputation themes, although the assigned text treats these through its discussions of attributions and restructuring.',
    'Mindfulness-based cognitive therapy teaches awareness and distance from distressing thoughts. The textbook’s recurrence study found a clearer benefit among people who had already experienced several depressive episodes. Studying relapse after recovery answers a different question from testing symptom change during an initial treatment.'
  ], [
    ['Transference','A prior relationship pattern is brought into the therapeutic relationship.'],
    ['Rational emotive behavior therapy','Ellis’s cognitive approach using direct disputation of self-defeating beliefs.']
  ], [
    ['A therapist helps a client test the belief that everyone dislikes them and plan a social activity to gather new evidence. Which combination is this?', 'Cognitive and behavioral techniques in CBT', ['Free association and transference', 'Unconditional positive regard alone', 'Exposure to a phobic stimulus paired only with relaxation'], 'CBT addresses the interpretation and creates behavior that can generate new experiences.'],
    ['A study enrolls adults who have recovered from depression and compares the proportions who develop a new episode. What outcome is being measured?', 'Recurrence after recovery', ['Initial response during an acute episode', 'Agreement between two diagnostic manuals', 'Reliability of a one-time mood rating'], 'Follow-up in a recovered sample tests prevention of new episodes.']
  ]);

  integrate('mood-medication', 'Ch. 15, pp. 615–617, 624–628', [
    'SSRIs slow serotonin reuptake by acting on serotonin transporters. More transmitter remains available at the synapse. Improvement with a medication does not establish that the disorder was caused by a simple transmitter deficit. Lithium is a mood stabilizer used for bipolar disorder and requires blood-level monitoring. In the textbook’s lithium versus valproate comparison, gray matter increased in the lithium group, a correlate of treatment response and a clue rather than a complete mechanism.',
    'ECT induces a controlled seizure under anesthesia and can be used in severe mood illness. Memory effects are an important risk. Repetitive transcranial magnetic stimulation delivers external magnetic pulses. Compare both with deep brain stimulation, which uses implanted electrodes. A trial showing improvement in a sham group illustrates the importance of control conditions.',
    'The textbook discusses exercise, psychotherapy and medication as treatment approaches for depression. In one randomized study, all three groups improved and the difference among exercise, medication and their combination was not statistically significant. That finding concerns this sample, comparison and follow-up. It does not establish that the treatments are interchangeable in every case.'
  ], [
    ['Sham control','A comparison that mimics the experience of treatment without the active procedure being tested.']
  ], [
    ['A trial finds no statistically significant difference between three groups that all improved. What can you conclude?', 'The trial detected no difference on that outcome', ['All three treatments are proven equally effective for everyone', 'None of the participants benefited from treatment', 'The active treatment necessarily beat every alternative'], 'A nonsignificant contrast is not proof of universal equivalence. Interpret the design, precision and outcome.'],
    ['Which statement best captures the inference from a medication that acts at the serotonin transporter?', 'It changes serotonin availability in a potentially multifactorial disorder', ['It establishes that every case was caused by low serotonin', 'It reduces serotonin availability by accelerating reuptake', 'The transmitter mechanism excludes any contribution from life events'], 'A treatment mechanism and the original causes of a disorder are different questions.']
  ]);

  integrate('personality-disorders', '§14-13, pp. 586–595 and ch. 15, pp. 632–636', [
    'The textbook emphasizes enduring difficulties in identity, traits, empathy or intimacy. Its age-18 generalization reflects caution about diagnosing a pattern while personality is still developing. The review asks for five course descriptors. Use the prior review summary for the broad features and check the exact lecture list when available. Keep it separate from current diagnostic nuance and the specific minimum age for antisocial personality disorder.',
    'ASPD emphasizes persistent disregard for rights and behavior such as deceit or irresponsibility. Psychopathy emphasizes interpersonal and affective features as well as behavior. BPD involves broad instability in relationships, identity and emotion with sensitivity to abandonment. Bipolar disorder is organized around sustained episodes. NPD centers on grandiosity, admiration and empathy difficulties. Grandiose and vulnerable narcissism are research constructs rather than official subtypes. A trait questionnaire or one interpersonal incident cannot establish a diagnosis.',
    'The textbook treats outcomes as disorder-specific. DBT for BPD develops skills for managing distress, emotion and relationships. Its priorities include immediate safety, behaviors that block treatment, and functioning. Treatment evidence for ASPD and NPD is more limited. The text discusses building a strong therapeutic alliance in NPD and targeting specific behaviors in ASPD. Medication may address symptoms or co-occurring conditions.'
  ], [
    ['Therapeutic alliance','A collaborative working relationship between a clinician and the person receiving care.']
  ], [
    ['Why can grandiose and vulnerable narcissism be useful concepts without being diagnoses?', 'They describe patterns of trait expression in research', ['Each is an official mutually exclusive DSM subtype', 'They can each be established from one episode of defensiveness', 'A personality questionnaire is equivalent to a diagnostic interview'], 'The research labels help describe variation. Their use does not turn each trait pattern into a separate diagnostic category.'],
    ['In the textbook’s DBT priority order, which target should receive attention before a behavior interfering with therapy?', 'Immediate safety', ['A long-term preference about hobbies', 'A narrow trait-score difference', 'The choice between two personality inventories'], 'DBT prioritizes dangerous behavior, then behaviors that interfere with therapy, then quality-of-life problems.']
  ]);

  integrate('psychosis', '§14-5, pp. 561–564', [
    'Schizophrenia can affect perception, thinking, movement and emotional expression. Delusions concern beliefs such as persecution, grandiosity or outside control. Hallucinations concern perceptual experiences without matching external input and are often auditory. Disorganized speech can shift between loosely related meanings. Changes in movement may include catatonia. Diminished outward emotional expression and reduced initiation of goal-directed activity are negative symptoms. A flat expression provides limited evidence about someone’s private feelings.',
    'Psychosis occurs in more than one condition. The textbook presents a spectrum and symptom dimensions. The older subtypes named in the review sheet are historical terminology, with the symptom domain approach used for the textbook comparison.'
  ], [
    ['Avolition','Reduced initiation or pursuit of goal-directed activity.'],
    ['Catatonia','A syndrome involving marked changes in movement or responsiveness.']
  ], [
    ['Someone initiates few goal-directed activities despite having the opportunity and physical ability. Which schizophrenia symptom is illustrated?', 'Avolition', ['Grandiosity', 'An auditory hallucination', 'A delusion of control'], 'Avolition is a negative symptom involving reduced motivation and initiation.']
  ]);

  integrate('schizophrenia-treatment', '§14-5, pp. 562–568 and ch. 15, pp. 623–624', [
    'Family, adoption and twin findings support genetic vulnerability. In the textbook’s historical estimate, identical twin concordance is near one half, leaving considerable room for other influences. Enlarged ventricles, lower frontal activity and altered cortical development are group correlates. Stress, the prenatal environment and heavy cannabis use are among studied contributors. Disadvantage can increase exposure to stress, and illness can also make it harder to sustain employment. Associations between cannabis and first-episode psychosis can also reflect shared vulnerability.',
    'Dopamine-enhancing drugs can produce some psychosis-like symptoms, and dopamine blockade can improve hallucinations and delusions. Incomplete response, weaker effects on some negative symptoms, and findings about glutamate complicate a single-transmitter account. Older antipsychotics can cause movement effects, including tardive dyskinesia. Newer drugs differ in receptor profile and adverse effects, including metabolic effects.',
    'Medication and psychosocial rehabilitation target different outcomes. Supported employment or housing, family education and practice with social or daily-living skills can improve functioning. Symptom relief and sustained functional recovery are distinct results.'
  ], [
    ['Tardive dyskinesia','Involuntary movements that can develop with exposure to some antipsychotic medications and may persist.']
  ], [
    ['One identical twin develops schizophrenia and the other does not. How does this fit the evidence?', 'Genetic vulnerability can contribute without determining outcome', ['Different outcomes rule out any genetic contribution', 'The diagnosis must result from one unique environmental event', 'Identical twins should always receive the same diagnosis'], 'Concordance is elevated among identical twins but remains well below certainty.'],
    ['Why can hallucinations decline while a person still benefits from rehabilitation?', 'Daily functioning can need support even as symptoms improve', ['Rehabilitation only adjusts dopamine reception', 'Improved symptoms establish full functional recovery', 'Rehabilitation is only relevant before the first psychotic episode'], 'Skills training, education and practical support can address life outcomes beyond the severity of positive symptoms.']
  ]);

  integrate('additional-disorders', '§§14-9, 14-11–14-12 and ch. 15, pp. 630–632', [
    'Body dysmorphic disorder centers on distress and preoccupation about perceived physical flaws, often with repetitive actions such as checking. Dissociation can affect memory, identity or experience. Dissociative fugue is amnesia with travel or wandering that can involve identity confusion. In depersonalization or derealization, the person can feel unreal or detached while recognizing that the experience is a feeling.',
    'The textbook describes debate about mechanisms and treatment of dissociative identity disorder. Suggestive memory-retrieval techniques can create unreliable recollections. Somatic symptom disorder concerns excessive attention to and distress about symptoms that can be physically real or medically explained. Coordinated care and CBT can address functioning and distress while taking those symptoms seriously.'
  ], [
    ['Dissociative fugue','A form of dissociative amnesia accompanied by travel or wandering and possible identity confusion.']
  ], [
    ['A person says their surroundings feel like a dream but knows this sense of unreality is a feeling. Which feature differentiates the experience from a delusion?', 'Reality testing is intact', ['The experience necessarily involves identity loss', 'The person is intentionally producing symptoms', 'The person has a fixed belief that the world actually ceased to exist'], 'Depersonalization and derealization can be strongly felt while the person understands the experience is subjective.']
  ]);

  integrate('care-tools', 'Ch. 15, pp. 599–609, 615–618', [
    'Evidence-based practice asks a focused question, searches and appraises research, applies it with attention to expertise and the client’s circumstances, and measures outcomes to adjust care. Interviews, observation and standardized measures can give complementary information. Whether a treatment reduces symptoms, prevents relapse or improves daily functioning depends on what the study measures.',
    'Psychiatrists are physicians. Clinical psychologists usually train through a PhD or PsyD and supervised practice. Counselors and clinical social workers have specialized graduate training and practice under applicable licenses. Titles, training and prescribing authority are distinct. Therapy can be delivered individually, in groups, to couples or families, or via telehealth. Group treatment can model useful strategies and reduce isolation. Peer support is a different format from licensed psychotherapy. Language, privacy, access and client values matter.',
    'Deep brain stimulation uses implanted electrodes to alter activity. Magnetic stimulation uses an external device, while electroconvulsive therapy induces a controlled seizure. Psychosurgery alters tissue. Neurofeedback teaches regulation using information from a measured signal such as EEG, while biofeedback can use other signals such as muscle tension. Results depend on the condition, protocol and study comparison.'
  ], [
    ['Group therapy','Psychotherapy led by a clinician for more than one participant at a time.'],
    ['Biofeedback','Information about a physiological signal used to practice regulating it.']
  ], [
    ['What should evidence-based practice do after selecting and applying a well-supported treatment with a client?', 'Track the outcomes and adapt care to the client', ['Assume the research average applies to the client exactly', 'Replace assessment with the clinician’s preferred theory', 'Ignore adverse effects when symptoms improve'], 'Evidence-based practice includes ongoing evaluation and adaptation to the person’s experience.'],
    ['Which example best distinguishes neurofeedback from brain stimulation?', 'A participant practices regulating a displayed EEG signal', ['An implanted lead delivers current to a selected neural target', 'A magnetic device changes activity from outside the skull', 'Electrical stimulation induces a seizure under anesthesia'], 'Neurofeedback provides information for learning. The other procedures deliver energy to alter activity directly.']
  ]);
})();
