(() => {
  'use strict';
  const {add} = Exam4Content;
  const social = (id, title, slides, ...detail) =>
    add('Social Psychology III', id, title, 'Social Psychology III slides ' + slides + ' · Nov. 19 lecture captions', 'lecture', ...detail);
  const stress = (id, title, slides, ...detail) =>
    add('Stress and Health', id, title, 'Stress and Health slides ' + slides + ' · Nov. 24 lecture captions', 'lecture', ...detail);
  const personality = (id, title, slides, ...detail) =>
    add('Personality', id, title, 'Personality slides ' + slides + ' · Dec. 1 lecture', 'lecture', ...detail);

  social('dilemma', 'Cooperation and the Prisoner’s Dilemma', '4–8', [
    'The Prisoner’s Dilemma uses game theory to model how individual incentives can undermine cooperation. In the class payoff matrix, both cooperating earn 3 each, both defecting earn 1 each, and a lone defector gets 5 while the cooperator gets 0. In a single round, defection gives the higher personal payoff regardless of the other player’s choice. Both players would still be better off with mutual cooperation than mutual defection. The slide’s takeaway for the review question: the game models why cooperation can be rare, and trust strongly influences whether players cooperate.',
    'In the class activity, pairs played 15 rounds and tried to maximize their own points. Repetition makes trust and reputation matter. Tit-for-tat starts by cooperating, then copies the partner’s previous choice. Defection gets a response, but cooperation resumes if the partner cooperates again. The strategy can support cooperation in repeated interactions, though mistakes can trigger alternating retaliation.'
  ], [
    ['Prisoner’s Dilemma','A game in which individual incentives favor defection in a single round, even though both players gain more from mutual cooperation than mutual defection.'],
    ['Tit-for-tat','Cooperate on the first round, then copy the other player’s previous choice.']
  ], 'Explain why defection is tempting in one round and why cooperation can develop over repeated rounds.', [
    ['If Player B cooperates, what does Player A earn by defecting in the class matrix?', '5 points', ['3 points','1 point','0 points'], 'The lone defector gets 5 and the cooperator gets 0.'],
    ['What makes the Prisoner’s Dilemma a dilemma?', 'Individually attractive choices can produce a worse joint outcome', ['Both players benefit most when both defect','Cooperation earns more regardless of the partner’s choice','Each player’s payoff is independent of the other’s choice'], 'Defection dominates in one round, but mutual defection yields 1 each versus 3 each for mutual cooperation.'],
    ['A tit-for-tat player’s partner defected last round and cooperates this round. What does the tit-for-tat player do this round?', 'Defects in response to last round', ['Cooperates because the partner cooperates this round','Cooperates because the strategy is always forgiving','Defects for all remaining rounds'], 'The strategy responds to the previous move, then returns to cooperation after seeing one.'],
    ['According to slide 8, what does the Prisoner’s Dilemma tell us about cooperation?', 'It can be rare, and trust influences it', ['It is the dominant choice in a single round','It is guaranteed once players know the matrix','It depends only on which player moves first'], 'The lecture says the game models why cooperation can be rare, with trust and tit-for-tat supporting it over repeated play.']
  ], [{title:'Brosnan and de Waal (2003) · Capuchin responses to unequal rewards',url:'https://www.nature.com/articles/nature01963'}]);

  social('altruism', 'Altruism and three explanations for helping', '9–15', [
    'Altruism benefits another individual at a possible cost to the helper. It poses an evolutionary puzzle when helping reduces the helper’s own survival or reproduction. The lecture gives three routes by which apparently costly helping can still benefit the helper or the propagation of shared genes.',
    'Personal benefit, sometimes called the selfishness explanation, includes rewards such as feeling good or gaining social approval. Ferguson et al. (2008) found that expectations of personal benefit predicted later blood donation better than beliefs about societal benefit. This is predictive evidence, with room for multiple motives.',
    'Inclusive fitness includes effects on relatives’ reproduction, weighted by relatedness. The lecture examples are adoption by relatives in Oceania (Silk, 1980) and Belding’s ground squirrel alarm calls. Squirrels were more likely to call when relatives were nearby, helping them escape while calling may draw attention to the caller. Reciprocal altruism involves helping with the possibility of returned aid later. Vampire bats can share food with hungry roostmates and receive food in return in later encounters.'
  ], [
    ['Altruism','Helping that benefits someone else at a potential cost to the helper.'],
    ['Personal benefit','Helping can bring a reward to the helper, such as feeling good.'],
    ['Inclusive fitness','Helping relatives can promote transmission of genes shared with the helper.'],
    ['Reciprocal altruism','Aid may be returned in a future encounter, including between nonrelatives.']
  ], 'Why is altruism an evolutionary puzzle? Explain each of the three accounts with one lecture example.', [
    ['Why can helping close relatives increase inclusive fitness?', 'Relatives are more likely to carry some of the helper’s genes', ['Relatives are guaranteed to repay help','Helping requires no expenditure for a relative','Relatives receive fewer benefits from aid'], 'Benefits to relatives can contribute to the propagation of shared genes.'],
    ['What did Ferguson’s blood donation example show?', 'Expected personal benefits predicted future donation better than expected societal benefits', ['Expected societal benefits predicted donation better than personal benefits','Donors were randomly assigned to help relatives or strangers','Personal benefits predicted stated intentions only, with actual donation unmeasured'], 'The lecture highlights prediction of later donation from beliefs about personal benefit.'],
    ['Two unrelated bats take turns sharing food when one has failed to feed. Which account fits best?', 'Reciprocal altruism', ['Inclusive fitness','Diffusion of responsibility','Instrumental aggression'], 'Repeated encounters make it possible for the recipient to return the benefit later.']
  ]).shortAnswers = [
    ['Give an example of helping motivated by an internal reward.', 'A student gives up an evening to tutor a classmate because seeing the classmate improve makes the student feel proud.'],
    ['Give an example of costly helping that could increase the helper’s inclusive fitness.', 'A person risks injury to pull their sibling to safety, improving the survival chances of a close relative who shares some of their genes.']
  ];

  social('bystanders', 'The bystander effect and helping', '16–21', [
    'The murder of Kitty Genovese prompted research on how witnesses respond to emergencies. The original press account overstated what witnesses saw and what they did. Darley and Latané tested helping in staged emergencies, such as a participant hearing what seemed to be another person having a medical emergency over an intercom. People who thought others could also hear it were slower or less likely to respond. The case motivated research, and the controlled studies tested the effect.',
    'The bystander effect concerns an individual witness’s likelihood or speed of helping when other witnesses are present. Diffusion of responsibility occurs when each person assumes someone else will act. Ambiguity can make action less likely because people are unsure whether there is an emergency and look to others for cues. A clear need makes help more likely.',
    'Cohesion can raise helping when people feel connected to an established group. The social responsibility norm encourages helping those who need assistance. A larger group can therefore have different effects depending on how clearly people recognize the situation and feel responsible.'
  ], [
    ['Bystander effect','The presence of other witnesses can decrease the chance that a given individual helps.'],
    ['Diffusion of responsibility','Each person feels less personally responsible when other people could act.'],
    ['Social responsibility norm','The expectation that people will help those who need assistance.']
  ], 'Explain how responsibility, ambiguity and group cohesion affect helping.', [
    ['Several witnesses all assume someone else has called for assistance. What explains their inaction?', 'Diffusion of responsibility', ['Reciprocal altruism','Inclusive fitness','Social responsibility norm'], 'Responsibility feels spread across the group.'],
    ['Which change most directly reduces ambiguity?', 'The person clearly states that they need immediate help', ['The same emergency occurs in a larger crowd','The location becomes more familiar to witnesses','A witness learns the person’s name'], 'A clear statement helps witnesses decide that the situation requires action.'],
    ['Why might a cohesive group show more helping than a group of strangers?', 'Members may feel a stronger obligation to one another', ['All cohesive groups are smaller','Members have fewer cues about what is happening','A group identity makes individual action impossible'], 'A shared connection can strengthen responsibility and willingness to act.']
  ], [
    {title:'Manning et al. · Historical evidence on the Genovese account',url:'https://pubmed.ncbi.nlm.nih.gov/17874896/'},
    {title:'Levine et al. · Public conflicts and group size',url:'https://doi.org/10.1177/0956797611398495'},
    {title:'Philpot et al. · Bystander intervention in public conflicts',url:'https://doi.org/10.1037/amp0000469'}
  ]);

  social('aggression', 'Aggression, hormones and social behavior', '22–27', [
    'Aggression is behavior intended to harm. Physical, verbal and relational describe forms. Relational aggression harms social ties or standing through actions such as exclusion or spreading rumors. Instrumental aggression describes a motive: harm is used to obtain a goal. A threat used to gain status can be both instrumental and relational. Hostile aggression is driven primarily by anger and intent to hurt.',
    'Slide 23 states that males are more aggressive than females in many species, an example of sexual dimorphism. The lecture described average differences in children: boys showed more physical aggression, girls more indirect or relational aggression, and verbal aggression was similar. Individuals overlap, and expression depends on age, situation and how behavior is measured. Sexual dimorphism means typical differences between sexes in a species.',
    'In the mouse intrauterine position example, a 0M female fetus has no male neighbors, a 1M female has one and a 2M female has two. Position affects prenatal hormone exposure. The lecturer described 2M females showing more aggression as adults in an intruder test than females with fewer male neighbors. This is rodent evidence that prenatal conditions can matter. Testosterone can also relate to competition and dominance later in life, with social context affecting the association.',
    'Low serotonin was correlated in the examples with higher aggression scores and examples of impulsive harmful behavior, including impulsive arson and animal abuse. A correlation does not identify a single cause or predict what any particular person will do.'
  ], [
    ['Instrumental aggression','Harm used as a means to achieve another goal.'],
    ['Relational aggression','Harm to social relationships, belonging or reputation.'],
    ['Intrauterine position effect','Variation in prenatal exposure and later behavior associated with neighboring fetuses’ positions in a litter.']
  ], 'Separate form from motive, then explain what 0M, 1M and 2M refer to and what the rodent comparison can show.', [
    ['Someone spreads a rumor to exclude a rival and secure a leadership role. How can the act be classified?', 'Relational in form and instrumental in motive', ['Physical in form and instrumental in motive','Relational in form and necessarily noninstrumental','Verbal in form and unrelated to social standing'], 'The action damages reputation and serves a separate goal.'],
    ['What distinguishes the 2M and 0M female mice in the example?', 'Whether two or zero adjacent fetuses were male', ['Whether the mothers produced two or zero litters','Whether the pups were assigned to two or zero days of testing','Whether two or zero adult strangers were presented'], 'The names identify the number of male fetal neighbors, which can affect prenatal exposure.'],
    ['What can be concluded from the reported serotonin findings?', 'Lower levels were associated with higher aggression measures', ['Low serotonin determines which individual becomes aggressive','Lower serotonin proved that aggressive behavior cannot be learned','Aggression was randomly assigned to serotonin groups'], 'The lecture used correlates, which do not establish causation.'],
    ['A club member circulates a damaging rumor about a newcomer and pressures friends to leave them out of gatherings. Which form of aggression is most directly illustrated?', 'Relational aggression', ['Physical aggression','Defensive aggression','Maternal aggression'], 'The harm is directed at the newcomer’s reputation and relationships.'],
    ['Which summary matches slide 24 on sex differences in children’s aggression?', 'Boys more physical, girls more relational, verbal about equal', ['Boys more verbal, girls more physical, relational about equal','Girls more physical, boys more relational, verbal about equal','Boys higher on every form of aggression measured'], 'Boys and girls were equally verbally aggressive. Boys used more physical aggression and girls more indirect (relational) aggression.']
  ], [
    {title:'Dabbs et al. · Testosterone and behavior in a male prison sample',url:'https://doi.org/10.1016/0191-8869(94)00177-T'},
    {title:'Dabbs and Hargrove · Testosterone and behavior in a female prison sample',url:'https://pubmed.ncbi.nlm.nih.gov/9316179/'}
  ]);

  social('learning-aggression', 'Learning aggression and the Lee study', '28–31', [
    'Observational learning occurs when people acquire behavior by watching others. In Bandura’s Bobo doll work, children exposed to an aggressive adult model were more likely to imitate modeled acts than comparison children. Learning can occur through observation without the child first being rewarded for each act.',
    'Lee et al. (2013) followed families over time. Mothers and fathers reported their prior-month spanking frequency when the child was age 3. At age 5, parents rated child aggression using the aggression subscale of the Child Behavior Checklist. The slides report higher risk associated with spanking by either parent and the highest risk when both parents reported spanking more than twice in the prior month. The greatest-risk comparison in the paper is an association after adjustment, not an experimental result.',
    'Keep the studies separate: Bandura manipulated exposure to a model. Lee measured naturally occurring parenting behavior and a later outcome. Measuring the predictor before the outcome improves the time-order evidence, while confounding and bidirectional influences remain possible.'
  ], [
    ['Observational learning','Acquiring behavior by watching another person model it.'],
    ['Longitudinal study','Measures variables at more than one point over time, here spanking at age 3 and aggression at age 5.']
  ], 'Describe what Lee measured at ages 3 and 5 and why the design cannot prove causation.', [
    ['What measured later aggression in Lee et al.?', 'The Child Behavior Checklist aggression subscale', ['Frequency of spanking in the previous month','Imitation counts from a Bobo doll task','Ratings of aggression from a noise-blast task'], 'Parents reported spanking at age 3 and rated child aggression at age 5.'],
    ['Which group had the greatest reported risk in the combined analysis?', 'Children spanked more than twice by both parents', ['Children who saw an aggressive model once','Children spanked once by either parent','Children whose parents never reported spanking'], 'The combined analysis found the highest risk when both parents reported more than two instances in the prior month.'],
    ['Why can the Lee result support a prediction without establishing causation?', 'Spanking was measured in families rather than randomly assigned', ['Aggression was measured before spanking','Children were randomly assigned to different parents','The study measured what parents intended without measuring aggression'], 'A prospective association can still reflect other differences between families.']
  ], [{title:'Lee et al. (2013) study abstract',url:'https://pubmed.ncbi.nlm.nih.gov/24019558/'}]);

  social('catharsis', 'Catharsis and the Bushman experiment', '32–35', [
    'Catharsis is the idea that expressing strong feelings discharges them and brings relief. Bushman (2002) angered participants, then varied the activity. One group used a punching bag while thinking about the person who angered them (rumination). Another used it while thinking about fitness (distraction). A control group had no punching bag.',
    'The independent variable was the assigned activity condition. The behavioral dependent measure was the intensity and duration of a noise blast participants chose for the person who had angered them. The rumination group was angrier and more aggressive than the other groups. In this experiment, venting while dwelling on the provocation amplified the response.',
    'Compare Bushman with Lee. Bushman directly varied the condition and measured a laboratory response. Lee measured naturally occurring spanking and later behavior. Both ask about aggression with different evidence and limitations.'
  ], [
    ['Catharsis','Proposed relief of strong emotion through its expression or release.'],
    ['Rumination','Repetitive attention to the provoking event or the person who caused it.']
  ], 'Reconstruct the three conditions, the aggression measure and the result that challenged catharsis.', [
    ['Which was the independent variable in Bushman’s experiment?', 'Assigned activity after the provocation', ['How angry each person reported feeling','The intensity of the selected noise','The duration of the selected noise'], 'Activity type and focus were assigned. The responses were measured afterward.'],
    ['Which result most directly contradicts the catharsis prediction?', 'The punching-bag rumination group was the most aggressive', ['The fitness group thought about exercise','The control group did not use a punching bag','The participants received criticism before the activity'], 'Catharsis predicts relief after expression, but the rumination group showed more anger and aggression.'],
    ['Which pair of groups isolates the difference between rumination and distraction most directly?', 'The two punching-bag groups', ['Rumination and the no-bag control','Distraction and the no-bag control','All three groups collapsed together'], 'Both groups performed the same physical activity while focusing on different thoughts.']
  ], [{title:'Bushman (2002) · Catharsis, rumination and distraction',url:'https://public.websites.umich.edu/bbushman/PSPB02.pdf'}]).shortAnswers = [
    ['Predict what happens to anger if someone hits a punching bag while replaying a supervisor’s criticism, and explain why.', 'Hitting the bag while dwelling on the criticism is unlikely to relieve anger and can intensify it because the activity keeps attention on the provocation.']
  ];

  stress('gas', 'Stressors, stress and Selye’s model', '5–7', [
    'Stressors are demands or threats, including acute events and chronic pressures. Stress is the physical and psychological response to those demands. For example, an approaching deadline is the stressor and muscle tension and worry are parts of the response.',
    'Selye’s General Adaptation Syndrome (GAS), called the General Adaptation Response on the slides, has three phases. Alarm mobilizes resources for fight or flight. Resistance sustains coping while the stressor continues. Exhaustion describes depleted reserves and poorer ability to withstand a prolonged demand. In a case example, look for a persistent stressor followed by worsening everyday functioning, such as continuing trouble sleeping or eating after months of coping. The graph is a model of stress resistance over time, with reduced resistance in exhaustion.'
  ], [
    ['Stressor','An event or ongoing demand that challenges or threatens well-being.'],
    ['Stress','The physical and psychological response to a demand.'],
    ['Alarm → resistance → exhaustion','Initial mobilization, sustained coping, and depleted reserves with persistent stress.']
  ], 'Give a stressor and a response to it, then explain the three phases of GAS in order.', [
    ['A deadline moves up and a student starts feeling tense. Which is the stressor?', 'The shortened deadline', ['The student’s muscle tension','The experience of worry','The physiological response'], 'The demand is the stressor. Tension and worry are responses.'],
    ['Someone maintains their work through a prolonged challenge after the initial alarm. Which GAS phase fits?', 'Resistance', ['Exhaustion','Primary appraisal','Alarm'], 'Resistance describes the period of sustained coping.'],
    ['A student initially keeps up while working nights and attending classes, but after months of the same schedule their sleep, appetite and ability to manage daily tasks deteriorate. Which GAS stage best fits this change?', 'Exhaustion', ['Alarm','Resistance','Recovery'], 'The sustained demands outlast the student’s ability to keep adapting, and everyday functioning declines.']
  ]);

  stress('sam-hpa', 'Fear, the amygdala, SAM and HPA', '8–9', [
    'The amygdala helps process fear-related significance and organize learned fear responses. The slide shows a rodent learning that a tone predicts a shock. The tone can then elicit freezing. The instructor emphasized the amygdala’s role over memorizing sensory relay details or relearning conditioning terminology.',
    'The sympathetic adrenal–medullary (SAM) system is the faster response. After a perceived stressor, sympathetic activation stimulates the adrenal medulla to release epinephrine (adrenaline) and norepinephrine into the bloodstream. This rapidly mobilizes the body for immediate action. The HPA axis is slower: hypothalamus signals pituitary, pituitary signals adrenal cortex, and the cortex releases cortisol. Cortisol helps mobilize energy and regulate the response. Both systems can activate in acute stress, while HPA effects are slower and can persist.'
  ], [
    ['Amygdala','Helps learn and respond to fear-related cues.'],
    ['SAM system','Fast sympathetic response associated with epinephrine and norepinephrine.'],
    ['HPA axis','Slower endocrine pathway from hypothalamus through pituitary to adrenal cortex and cortisol.']
  ], 'Explain the amygdala’s role in a learned fear response, then contrast SAM and HPA by speed and chemical.', [
    ['Which pairing matches the lecture’s stress pathways?', 'SAM: rapid epinephrine response. HPA: slower cortisol response.', ['SAM: slow cortisol response. HPA: rapid epinephrine response.','SAM: rapid cortisol response. HPA: slower norepinephrine response.','SAM: slow norepinephrine response. HPA: rapid dopamine response.'], 'SAM rapidly mobilizes the sympathetic response. Cortisol is associated with the slower HPA axis.'],
    ['Why does the amygdala matter in the tone-and-shock example?', 'It helps process the learned fear significance of the tone', ['It secretes cortisol into the bloodstream','It is the principal auditory relay for all tones','It produces every voluntary movement in the task'], 'The lecture emphasized processing fear-related significance, including a previously neutral cue.'],
    ['Which response best fits the immediate SAM reaction to an unexpected alarm?', 'Rapid sympathetic mobilization with adrenaline release', ['Delayed cortisol release as the only response','Muscle relaxation before the event is appraised','A slow decrease in activity over days'], 'SAM mobilizes resources quickly, while HPA cortisol effects develop more slowly.']
  ]);

  stress('status-heart', 'Social status, cortisol and cardiovascular risk', '10–15', [
    'Abbott et al. (2003) compared primate species and dominance rank. The rank–cortisol pattern varied: subordinate animals had higher levels in some species, lower in others, and similar levels in others. Two predictors of relatively higher cortisol among subordinates were more frequent stressors and fewer opportunities for social support. Rank alone is insufficient to predict cortisol.',
    'Type A describes a cluster that includes competitiveness, urgency, impatience and easy hostility. The lecture distinguishes components: anger and hostility were more predictive of heart disease than competitive striving alone. Associations at the group level do not establish an individual diagnosis or a single causal pathway.'
  ], [
    ['Abbott et al.','Rank and cortisol varied across primate species. Stressor exposure and social support helped explain the variation.'],
    ['Type A behavior','A cluster of competitiveness, urgency, impatience and hostility. Hostility was the component more predictive of heart disease in the lecture.']
  ], 'What varied across species in Abbott, and which two conditions mattered? Which component of Type A matters most for the lecture comparison?', [
    ['Which pair best predicts higher relative cortisol among subordinates in Abbott’s comparison?', 'Frequent stressors and few chances for social support', ['Stable rank and abundant social support','Few stressors and many reconciliation opportunities','High competitive drive and low hostility'], 'The study compared stress exposure and access to social support across species.'],
    ['Which Type A feature is emphasized as more predictive of heart disease?', 'Hostility', ['Achievement striving','Preference for routines','Introversion'], 'The lecture separates hostility from competitiveness within the broader Type A pattern.']
  ], [{title:'Abbott et al. (2003) comparative analysis',url:'https://www.sciencedirect.com/science/article/pii/S0018506X02000375'}]);

  stress('appraisal', 'Appraisal, perceived control and coping', '16–22', [
    'Primary appraisal evaluates what an event means for you: is it stressful, a threat, or a challenge? Secondary appraisal assesses coping resources and control: what can I do about it? The slides call a threat response a negative appraisal (emphasizing potential loss) and a challenge response a positive appraisal (a demanding but manageable opportunity).',
    'The lecture sorts coping into three groups: mind management, body management and situation management. Everything in this lesson is mind management. Perceived control can improve coping when it helps people identify useful actions. Perceived lack of control can add stress. Rational coping involves facing the stressor and working to overcome it. Repressive coping avoids situations or thoughts that are reminders of the stressor and maintains an artificially positive viewpoint, which may provide short-term relief while leaving the demand unresolved.',
    'Problem-focused coping changes the problem, such as arranging tutoring. Emotion-focused coping regulates distress, such as calming down before an exam. Relationship-focused coping protects an important relationship, such as agreeing on how to share responsibilities during a stressful period. Controllability matters when choosing what to target.',
    'Reframing changes the interpretation of a stressor. Stress inoculation training builds and rehearses coping thoughts and skills for use in stressful situations. A student might rehearse responding to a difficult question with a manageable first step.'
  ], [
    ['Primary appraisal','Evaluate the meaning of the event and whether it presents a threat or challenge.'],
    ['Secondary appraisal','Evaluate control, coping options and available resources.'],
    ['Problem-focused coping','Take action to change the stressor or its demands.'],
    ['Emotion-focused coping','Manage the feelings produced by a stressor.'],
    ['Relationship-focused coping','Maintain relationships that could be strained by a stressor.'],
    ['Reframing','Interpret the same demand in a way that reduces perceived threat.']
  ], 'Identify primary and secondary appraisals in an example, then propose one response in each coping category.', [
    ['“Can I get enough help to handle this workload?” is an example of:', 'Secondary appraisal', ['Primary appraisal','Repressive coping','Social facilitation'], 'The student is judging resources and control.'],
    ['Which action most directly targets the stressor?', 'Negotiating a revised schedule for conflicting deadlines', ['Using slow breathing to settle down','Talking about feelings without changing the schedule','Reinterpreting a racing heart as readiness'], 'A revised schedule changes the source of the problem.'],
    ['Which example best fits relationship-focused coping?', 'Discussing how to divide duties so two partners support each other', ['Completing a task alone before a deadline','Using a monitor to observe heart rate','Avoiding reminders of a shared problem'], 'The action directly supports the relationship while coping with stress.'],
    ['A student practices responding to stressful thoughts with helpful self-talk before a presentation. Which approach fits?', 'Stress inoculation training', ['Repressive coping','Biofeedback','General adaptation syndrome'], 'Rehearsing coping skills in advance prepares the student to use them under stress.'],
    ['Before a hard exam, a student avoids the course page and keeps insisting it will all be fine. Which coping style fits?', 'Repressive coping', ['Rational coping','Problem-focused coping','Stress inoculation training'], 'Repressive coping avoids reminders and holds an artificially positive view instead of facing the stressor.']
  ]);

  stress('body-social', 'Body management, social support and the TED talk', '23–26', [
    'Body management approaches include relaxation therapy (consciously relaxing the body’s muscles), aerobic exercise and biofeedback. The slide says aerobic exercise promotes stress relief and well-being and may increase serotonin and endorphins. Biofeedback presents a physiological signal from a device, such as muscle tension or heart rate, so a person can practice changing their response. Situation management changes the circumstances, including seeking practical or emotional support.',
    'The lecture uses “tend and befriend” for tending to others and seeking affiliation under stress, a pattern discussed as more common among women on average. People of any gender can use social support, and context affects what they do.',
    'In the assigned Kelly McGonigal talk, treating stress as inherently harmful can encourage people to interpret a racing heart as a sign of danger. In Jamieson and colleagues’ lab experiment, participants taught to view arousal as useful showed a more efficient cardiovascular response during the task, including less blood-vessel constriction.',
    'In Keller and colleagues’ observational study, people reporting both high stress and a large perceived impact of stress on their health had higher mortality in follow-up. The study measured an association, so factors such as prior health could contribute to the pattern. The talk also links oxytocin to affiliation and describes separate observational evidence that the stress–mortality association varied with time spent helping others.'
  ], [
    ['Biofeedback','Information about a measured bodily function helps the person practice regulation.'],
    ['Situation management','Change the circumstances creating the demand, including access to help.'],
    ['Tend and befriend','Coping through caregiving, affiliation and seeking social support.']
  ], 'Separate body and situation management. Which result in the TED talk came from a lab task, and which claims were observational?', [
    ['A monitor displays muscle tension while a student practices relaxation. Which approach is this?', 'Biofeedback', ['Situational avoidance','Primary appraisal','Cognitive disputation'], 'The monitor returns information about a bodily function so regulation can be practiced.'],
    ['Which statement describes the reframing study discussed in the talk?', 'Rethinking arousal as helpful was associated with less vessel constriction during the task', ['Reframing eliminated the need for a physiological stress response','Reframing directly established that people live longer','Participants reduced stress by avoiding all interpersonal contact'], 'The lab example concerned immediate cardiovascular responses, not lifespan.'],
    ['Which response is an example of situation management?', 'Recruiting help to cover a shift during exams', ['Monitoring muscle tension','Changing what a racing heart means','Progressively relaxing muscle groups'], 'Asking for help changes the circumstances producing the stress.']
  ], [
    {title:'Kelly McGonigal · How to Make Stress Your Friend',url:'https://www.ted.com/talks/kelly_mcgonigal_how_to_make_stress_your_friend'},
    {title:'Jamieson et al. · Reappraising arousal',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC3410434/'},
    {title:'Keller et al. · Perceived harm from stress and mortality',url:'https://pubmed.ncbi.nlm.nih.gov/22201278/'}
  ]).shortAnswers = [
    ['Explain why McGonigal argues that giving people a blanket warning about stress can backfire.', 'Telling people that stress is inherently harmful can lead them to interpret arousal as a threat, and McGonigal cites an association between perceiving high stress as harmful and higher mortality.']
  ];

  stress('positive', 'Positive psychology, resilience and flow', '27–34 + review sheet', [
    'Positive psychology emphasizes normal behavior and human strengths, asking what creates resilience and what helps people find happiness. Positive psychotherapy (PPT) is presented as a treatment for depression that increases positive emotion, engagement and meaning, which differs from targeting negative symptoms. Happiness research can measure life satisfaction or experienced positive and negative affect, then test interventions with comparison groups and follow-up. For example, researchers can compare a group recording three good things with a group recording neutral events, then measure well-being over time. Experience sampling asks participants how they feel at different times during ordinary life.',
    'Know the five exercises from the slides: write a short biography describing how you would like to be remembered, respond with enthusiasm to someone else’s good news, deliberately savor a routine experience, record three good things and why they happened, and write and deliver a gratitude letter.',
    'Resilience is the ability to adapt in positive ways when facing life’s challenges. Maintaining or regaining everyday functioning while coping with distress can show resilience. Social ties, coping skills and access to resources can support it. Flow is absorbed engagement when a challenging task matches one’s skill, often with clear goals, feedback and altered time awareness. A task far above skill can feel overwhelming, and a task far below skill can be boring.'
  ], [
    ['Positive psychology','Study of strengths, positive experiences, well-being and conditions that support thriving.'],
    ['Savoring','Slow down and attend deliberately to a pleasant experience.'],
    ['Active constructive responding','Respond with visible enthusiasm and interest to another person’s good news.'],
    ['Resilience','Maintaining or regaining functioning during or after adversity.'],
    ['Flow','Deep absorption when challenge and skill are well matched.']
  ], 'List the five class exercises and distinguish flow from relaxation and resilience from never feeling stress.', [
    ['A friend shares good news and you ask excited questions and celebrate with them. Which exercise is this?', 'Active constructive responding', ['Savoring','Gratitude visit','Biography exercise'], 'The exercise directs enthusiastic attention to another person’s good news.'],
    ['A student writes down three good events and what contributed to each. Which exercise is this?', 'Blessings or three good things', ['Biography','Gratitude visit','Stress inoculation'], 'The exercise combines noticing positive events with reflecting on their causes.'],
    ['Which situation best supports flow?', 'A demanding task at the edge of a practiced skill, with clear feedback', ['A task so easy that attention repeatedly drifts','An overwhelming task with unclear expectations','A passive break with no goal or feedback'], 'Flow is absorbed engagement when challenge and capability fit.'],
    ['Which research question best illustrates the emphasis of positive psychology?', 'How do people use their strengths to find meaning in daily life?', ['Which clinical interview best detects a depressive episode?','How does time pressure affect memory for a word list?','How consistently do judges classify an inkblot response?'], 'Positive psychology investigates strengths, meaning and well-being in ordinary life.'],
    ['After a layoff, a person feels discouraged but seeks support, establishes new routines and gradually returns to normal functioning. Which concept best captures the overall adjustment?', 'Resilience', ['Flow','Repressive coping','General adaptation syndrome'], 'Resilience is positive adaptation in the face of a challenge. It can include a period of distress followed by recovery.'],
    ['How does positive psychotherapy differ from standard depression treatment, per slide 28?', 'It builds positive emotion, engagement and meaning', ['It targets negative symptoms one at a time until they resolve','It replaces therapy with aerobic exercise','It treats only people without a diagnosis'], 'PPT is a treatment for depression that increases positive emotion, engagement and meaning instead of targeting negative symptoms.']
  ]);

  add('Stress and Health','stress-health','Chronic stress, health and effects across generations',
    'Exam 4 review sheet · Chapter 16 textbook prompts · General study companion', 'textbook', [
    'Stress exposure varies with resources and circumstances. Financial hardship and lower work control can concentrate stressors while limiting support and recovery. Gender differences in stress exposure and coping can reflect social roles, discrimination, reporting and biology. Avoid assuming that every member of a group has the same response.',
    'Cross-generational effects can arise through shared living conditions, caregiving, and the prenatal environment. Epigenetics refers to changes in how genes are regulated without changing the DNA sequence. Stress can influence regulation, including marks such as DNA methylation. Evidence of an effect in an exposed pregnancy or child does not by itself show a mark is inherited across unexposed generations.',
    'Acute stress can briefly shift immune activity. Repeated or chronic stress can dysregulate immune responses, including changing inflammation and weakening aspects of defense against infection. Stress can affect mood and disrupt sleep. Sleep disruption, appetite changes and changes in activity can affect weight in either direction. Health and stress can influence each other.'
  ], [
    ['Epigenetics','Regulation of gene activity through mechanisms that do not alter the DNA sequence.'],
    ['Cross-generational effects','Effects on descendants through environmental, prenatal, behavioral or potentially biological pathways.'],
    ['Chronic stress and immunity','Repeated stress can change immune regulation, inflammation and susceptibility to infection.']
  ], 'Explain three routes for cross-generational effects and describe how chronic stress can influence sleep, mood, weight and immunity.', [
    ['Which example is epigenetic?', 'A change in DNA methylation alters the expression of a gene', ['A nucleotide in the gene’s sequence is replaced','An extra chromosome is inherited','A person chooses a different coping action'], 'Epigenetic regulation changes how genes are expressed without changing the sequence.'],
    ['What is the strongest conclusion from finding stress-related differences in children exposed prenatally?', 'Prenatal exposure may matter, and this alone does not establish inheritance across unexposed generations', ['A genetic mutation must account for the difference','The result proves an epigenetic mark will persist indefinitely','The result rules out caregiving and shared circumstances'], 'Direct exposure leaves several pathways open. Transgenerational inheritance requires different evidence.'],
    ['Why might lower socioeconomic status be associated with more chronic stress?', 'Greater exposure to some stressors and fewer resources to manage or recover from them', ['Socioeconomic status fixes each person’s cortisol level','Tending and befriending only occurs in high-income groups','Primary appraisal occurs only where resources are limited'], 'Differences in exposure, control, support and recovery can contribute.']
  ], [{title:'Yehuda and Lehrner · Intergenerational effects and proposed epigenetic mechanisms',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC6127768/'}]);

  personality('freud', 'Freud’s personality structure and awareness', '3–8, 13–15', [
    'Personality is a person’s characteristic pattern of thinking, feeling and behaving. In Freud’s psychodynamic model, the id is primitive drives, present at birth, seeking immediate satisfaction (pleasure principle). The superego is internalized rules for right and wrong, the conscience. The slide defines the ego as “the self that others see.” It balances the demands of the id and superego against reality (reality principle).',
    'Awareness is a separate distinction. Conscious contents are currently accessible in awareness. Preconscious contents are outside immediate attention but retrievable, such as a familiar address. Unconscious contents are outside direct awareness. In the lecture’s simplified iceberg diagram, the id sits in the unconscious and the ego and superego are placed at the preconscious level. The diagram illustrates how much mental activity falls outside immediate awareness.',
    'A Freudian slip is a verbal or memory mistake linked to the unconscious mind. Still used: the unconscious (though less important than Freud believed) and defense mechanisms. No longer used: psychosexual development and the heavy emphasis on sexual issues as the root of personality types and psychological problems. Modern evidence for unconscious processing does not validate all of Freud’s explanations.'
  ], [
    ['Id','The proposed source of basic drives and immediate gratification.'],
    ['Ego','Mediates between drives, moral demands and what reality allows.'],
    ['Superego','Internalized moral standards and ideals.'],
    ['Preconscious','Information currently outside awareness that can be brought to mind.'],
    ['Freudian slip','An error Freud interpreted as expressing an unconscious thought or motive.']
  ], 'Use one everyday conflict to distinguish id, ego and superego, then define the three levels of awareness.', [
    ['“I want it now, but I will wait until I can afford it.” Which structure mediates this compromise?', 'Ego', ['Id','Superego','Preconscious'], 'The ego mediates drives and standards in light of reality.'],
    ['You can recall your previous address easily once asked. Where was the information immediately before the question?', 'Preconscious', ['Conscious','Unconscious in the repressed sense','Superego'], 'Retrievable information outside current attention is preconscious in the model.'],
    ['Which Freudian idea does the course treat primarily as historical?', 'Personality develops through psychosexual stages', ['Some mental processes occur outside awareness','People may defensively manage distress','Internal conflicts can affect behavior'], 'The slides identify psychosexual stages as an idea no longer used in the original form.'],
    ['Where does the instructor’s simplified iceberg diagram place the ego and superego?', 'At the preconscious level', ['Entirely at the conscious level','With the id in the unconscious','Outside the three levels of awareness'], 'The course diagram places the ego and superego beneath the surface of current awareness, with the id deeper in the unconscious.']
  ]);

  const defenses = personality('defenses-stages', 'Defense mechanisms and psychosexual stages', '9–15', [
    'Freud described defense mechanisms as ways the ego manages threatening impulses or feelings. The lecture stresses recognizing seven from examples. Denial means refusing to acknowledge a disturbing reality, such as acting as though a diagnosis never happened. In Freud’s theory, repression means the distressing material is outside awareness. Projection attributes one’s own unacceptable feeling to someone else, while displacement redirects an emotion toward a different target.',
    'Reaction formation means expressing the opposite of a threatening feeling. Rationalization supplies a plausible excuse, such as justifying cheating by saying everyone does it. Sublimation channels an impulse into a constructive activity. In the instructor’s illustration, anger taken out on someone at home is displacement. Putting that energy into a demanding and socially valued activity can illustrate sublimation.',
    'Freud’s historical psychosexual theory proposed that the focus of gratification changes across development and that unresolved conflict can produce fixation. For example, the oral stage centers on experiences such as sucking and feeding. Learn the general idea and the meaning of fixation.'
  ], [
    ['Projection','Attribute one’s own unacceptable feeling or impulse to someone else.'],
    ['Displacement','Redirect emotion from its source to a less threatening target.'],
    ['Rationalization','Offer a plausible explanation that conceals an uncomfortable motive or outcome.'],
    ['Reaction formation','Display a response opposite to a threatening impulse.'],
    ['Fixation','In Freud’s historical account, persistent focus on a stage after unresolved conflict.']
  ], 'Identify defenses from examples and explain what Freud proposed was changing across his stages.', [
    ['After being criticized at work, someone takes their anger out on a roommate. Which defense fits?', 'Displacement', ['Projection','Denial','Reaction formation'], 'The anger is redirected toward a less threatening target.'],
    ['Someone who resents a teammate insists the teammate is the resentful one. Which defense fits?', 'Projection', ['Sublimation','Regression','Rationalization'], 'The person attributes their own feeling to someone else.'],
    ['A student justifies cheating by saying nearly everyone in the class does it. Which defense best fits?', 'Rationalization', ['Denial','Projection','Displacement'], 'The student supplies a plausible-sounding excuse to make their own behavior seem acceptable.', 'captions-q1'],
    ['What did fixation mean in Freud’s theory of development?', 'An unresolved conflict keeps some attention or behavior tied to a developmental focus', ['A person blames someone else for their own impulse','Reinforcement strengthens a response after a reward','A stable trait can only be measured once adulthood begins'], 'Freud proposed that unresolved conflicts could continue to shape personality after a stage ends.', 'captions-q2'],
    ['Someone channels aggressive impulses into a career as a surgeon. Which defense does the slide example illustrate?', 'Sublimation', ['Reaction formation','Projection','Denial'], 'Sublimation channels socially unacceptable impulses into constructive, even admirable, behavior.']
  ]);
  defenses.examNote = 'Dec. 1 lecture emphasis: recognize defense mechanisms from examples. Know the general idea behind Freud’s psychosexual theory and what a Freudian slip is. Individual stages, order and ages are optional.';
  defenses.background = [
    'Freud’s historical sequence was oral, anal, phallic, latency and genital. The first three focused on the mouth, elimination and genital awareness respectively. Latency was a quieter period and the genital stage centered on mature sexual interests.'
  ];

  personality('approaches', 'Neo-Freudian, behavioral and humanistic approaches', '16–19', [
    'Neo-Freudians kept a psychodynamic interest in inner life but emphasized social relationships and competence more than Freud’s sexual drives. Jung proposed a collective unconscious and developed the introversion–extraversion distinction. Horney challenged Freud’s views about women and emphasized culture and relationships.',
    'Behaviorists explain persistent patterns through learning and consequences. A student may become more conscientious if planning and follow-through are repeatedly reinforced. The humanistic approach arose as a response to the psychodynamic and learning approaches. It views behavior as basically good, de-emphasizes abnormal behavior and focuses on successes, agency and growth. Maslow’s hierarchy goes from physiological needs and safety through belonging and esteem to self-actualization. Rogers emphasized acceptance and conditions that support growth. The instructor highlighted self-actualization, or realizing one’s potential, as the central idea to take from Maslow. The full ordering of the hierarchy is background.'
  ], [
    ['Neo-Freudians','Psychodynamic theorists who gave greater weight to social and cultural influences.'],
    ['Behaviorist approach','Learned habits or patterns persist through reinforcement and other learning processes.'],
    ['Humanistic approach','Focuses on growth, agency, fulfillment and strengths.'],
    ['Self-actualization','Developing one’s capacities and potential in Maslow’s model.']
  ], 'Explain how each approach would account for a persistent personality pattern. Identify Jung and Horney’s differences from Freud.', [
    ['Which statement best fits the Neo-Freudian shift described in class?', 'Social relationships and competence have a larger role', ['Sexual drives explain more than Freud proposed','Personality can only be explained by inherited traits','Personality is unrelated to earlier experience'], 'Neo-Freudians retained psychodynamic ideas and broadened the motivation beyond sexuality.'],
    ['Which explanation is most behaviorist?', 'Organized behavior persists because its consequences have reinforced it', ['An inherited predisposition fully determines organization','Organization reflects fulfillment of one’s potential','Organization is one factor in a questionnaire taxonomy'], 'Behaviorism explains the pattern through learning history and reinforcement.'],
    ['An approach studies conditions under which people grow and realize their potential. Which one is it?', 'Humanistic', ['Behaviorist','Psychosexual','Trait taxonomy'], 'Humanism centers on agency, strengths and fulfillment.']
  ]);

  personality('traits', 'Trait theory, Eysenck and the Big Five', '20–25', [
    'A trait is relatively consistent across situations, relatively stable over time and varies between people. A trait is a dimension, not a behavioral guarantee on a particular day. Factor analysis finds clusters of measures that tend to vary together, helping summarize many descriptors with fewer dimensions. Know what the method is for. The calculations are outside the lecture emphasis.',
    'The lecture’s Eysenck model has two axes: introversion–extraversion and emotional stability–neuroticism. A person can be high or low on either dimension independently. The lecture emphasizes the axes and how they combine. Names for the quadrants are optional. The Big Five are openness to experience (imagination, appreciation of art and curiosity about unfamiliar ideas or cultures), conscientiousness (organization and dependability), extraversion (sociability and assertiveness), agreeableness (cooperation and warmth) and neuroticism (tendency toward negative emotionality). Use OCEAN to recall their names.'
  ], [
    ['Trait','Relatively consistent and stable characteristic that varies across people.'],
    ['Factor analysis','Statistical method that groups correlated measurements into underlying dimensions.'],
    ['Eysenck’s two axes','Introversion to extraversion and emotional stability to neuroticism.'],
    ['OCEAN','Openness, conscientiousness, extraversion, agreeableness and neuroticism.']
  ], 'Explain the three trait criteria, name Eysenck’s two dimensions, and describe the five traits with examples.', [
    ['Which is an example of factor analysis in personality research?', 'Grouping questionnaire items whose scores tend to vary together', ['Assigning people randomly to personality types','Comparing one person to themselves on two dates','Interpreting an ambiguous image clinically'], 'Correlations among items reveal clusters that can be summarized as dimensions.'],
    ['A quiet, emotionally reactive person would fall where in Eysenck’s two-factor model?', 'Toward introversion and neuroticism', ['Toward extraversion and stability','Toward introversion and stability','Toward extraversion and high agreeableness'], 'Sociability and emotional stability are distinct axes.'],
    ['Which Big Five trait best fits someone who plans carefully and reliably follows through?', 'Conscientiousness', ['Openness','Agreeableness','Extraversion'], 'Conscientiousness describes organization, self-discipline and dependability.'],
    ['Which trait is most directly reflected by curiosity about unfamiliar ideas?', 'Openness', ['Neuroticism','Conscientiousness','Agreeableness'], 'Openness includes curiosity and receptivity to novelty.'],
    ['Someone experiments with unusual sounds in their music and seeks out unfamiliar artistic traditions. Which Big Five trait best fits these interests?', 'Openness to experience', ['Agreeableness','Extraversion','Conscientiousness'], 'Creative exploration, aesthetic interests and curiosity about unfamiliar art all point toward openness.']
  ]);

  personality('biology', 'Temperament, heritability and evolution', '26–32', [
    'Temperament describes early differences in activity, emotional reactivity and sociability. Kagan’s reactivity studies are a bridge from Development. An early disposition is a tendency, with room for experience and context to shape later personality.',
    'Twin research compares monozygotic twins, who share nearly all inherited variation, with dizygotic twins, who share about half on average. Greater similarity among MZ twins supports a genetic contribution under study assumptions. The lecture reports three adoption-study patterns. Identical twins can show similar traits whether raised together or apart. Adopted siblings in the same home showed little additional personality similarity compared with unrelated people chosen at random. Adopted children’s traits were largely unrelated to those of their adoptive parents. These patterns help distinguish genetic resemblance from influences shared by everyone in a household.',
    'Heritability estimates the share of differences in a trait within a particular population and environment associated with genetic variation. It ranges from zero to one (or 0–100%). This is a population estimate that can change with the environment. Evolutionary approaches ask how trait differences might have served adaptive functions or involved trade-offs, and trace some patterns to animal temperaments.'
  ], [
    ['Temperament','Early patterns of emotional reactivity, activity and sociability.'],
    ['Heritability','Proportion of trait variation in a population attributable to genetic variation under the conditions studied.'],
    ['MZ versus DZ comparison','Compare greater genetic similarity in identical twins with the average sharing in fraternal twins.']
  ], 'Describe twin and adoption evidence, then interpret a hypothetical heritability estimate of 50%.', [
    ['If a trait has 50% heritability in a sample, what does that mean?', 'Genetic variation accounts for about half the observed trait variation under those conditions', ['Each person’s score is half genetic and half environmental','The trait cannot change for half the people','Parents transmit precisely half of their personality to each child'], 'The estimate concerns variation across people in a specific population.'],
    ['Which result supports a genetic contribution under twin-study assumptions?', 'MZ twins resemble one another more on a trait than DZ twins', ['Both twin types take the same assessment','DZ twins grow up in the same country','Twin pairs have different first names'], 'Greater resemblance with higher genetic similarity suggests genetic influence.'],
    ['Which question reflects the evolutionary approach?', 'In what environments might variation in sociability be advantageous?', ['Which inkblot interpretation is most frequent?','Which test scores have greatest test–retest consistency?','Which responses correlated in a questionnaire factor analysis?'], 'The evolutionary approach examines adaptive functions and trade-offs.'],
    ['Which finding about adopted siblings was described in the Dec. 1 lecture?', 'Their personality scores showed little additional resemblance compared with unrelated people chosen at random', ['They resembled each other as strongly as identical twins','Their scores matched their adoptive parents on all Big Five dimensions','Their observed resemblance varied only with their age at testing'], 'The example concerns limited resemblance attributable to sharing a household. Experiences that siblings do not share can still shape personality.']
  ], [{title:'Bouchard et al. (1990) · Minnesota Study of Twins Reared Apart',url:'https://pubmed.ncbi.nlm.nih.gov/2218526/'}]);

  personality('assessment', 'Personality assessment and social cognitive concepts', '33–39 + review sheet', [
    'Direct observation records behavior in selected settings. It can be reliable with trained observers while being costly, time-consuming and limited when someone conceals behavior. Self-report inventories ask standardized questions, usually scored against norms. The Minnesota Multiphasic Personality Inventory (MMPI) is the lecture example. Its true-or-false items can have purposes that are hard for respondents to guess. Reliability means consistency, and validity concerns whether the measure supports the intended interpretation. Social desirability bias can distort answers when someone presents themselves in a favorable light, such as an applicant downplaying how often they lose their temper.',
    'A projective test presents ambiguous material and examines the person’s interpretation. Examples are the Rorschach inkblots and the Thematic Apperception Test (TAT), which asks for stories about ambiguous pictures. The instructor used the Rorschach’s standardized cards and elaborate scoring rules to illustrate how an ambiguous prompt can have a structured procedure. Distinguish format from evidence: the idea of projecting inner concerns is a rationale, with reliability and validity depending on the instrument, scoring and purpose.',
    'Textbook concept review: an internal locus of control is an expectation that one’s actions influence outcomes. An external locus emphasizes luck, powerful others or outside forces. Reciprocal determinism (Bandura) describes two-way influences among personal factors, behavior and environment. A confident student joins a club, the club offers practice, and that practice changes confidence.'
  ], [
    ['Self-report inventory','Standardized direct questions about oneself, such as the MMPI.'],
    ['Projective test','Responses to ambiguous material are interpreted, as in the Rorschach or TAT.'],
    ['Locus of control','An expectation about how much personal action versus outside forces influences outcomes.'],
    ['Reciprocal determinism','Personal factors, behavior and environment influence one another.']
  ], 'Contrast observation, inventories and projective methods. Explain locus of control and reciprocal determinism with different examples.', [
    ['Which pairing correctly distinguishes the two testing methods?', 'MMPI is a self-report inventory and Rorschach is projective', ['MMPI is projective and Rorschach is self-report','Both are direct behavioral observations','Both rely on constructing stories about ambiguous scenes'], 'The MMPI asks standardized questions. Rorschach interpretation starts with ambiguous inkblots.'],
    ['Someone answers inventory questions in a way that makes them look unusually generous. What is the measurement issue?', 'Social desirability bias', ['Interrater disagreement','Regression to the mean','External locus of control'], 'The motive to appear favorable can distort self-report.'],
    ['A student volunteers because of confidence, makes supportive friends, then becomes more confident. What fits?', 'Reciprocal determinism', ['External locus of control','Fixation','Factor analysis'], 'Behavior, social environment and personal beliefs affect each other.'],
    ['“Changing how I prepare can improve my performance” reflects:', 'An internal locus of control', ['An external locus of control','Reaction formation','Social desirability'], 'The person expects their own actions to influence the outcome.']
  ]);
})();
