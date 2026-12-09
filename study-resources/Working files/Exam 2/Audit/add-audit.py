from pathlib import Path
import json,shutil
r=Path('/Users/juliangarfield/Documents/Codex/2026-10-18/make-these-changes-to-psych-202/outputs/psych-202-source');site=r/'site'
# Correct the actual formula wherever it is used, including existing answer feedback.
for name in ['textbook-content.js','textbook-integration-data.js']:
 p=site/name;s=p.read_text().replace('mental age divided by chronological age','(mental age ÷ chronological age) × 100').replace('mental-age/chronological-age calculation','(mental age ÷ chronological age) × 100 calculation').replace('historical mental-age/chronological-age ratio IQ','historical ratio IQ, (mental age ÷ chronological age) × 100')
 p.write_text(s)
# The assigned trophy study measured endorsement, not simply receipt of trophies.
p=site/'textbook-integration-data.js';s=p.read_text().replace('A correlation between participation-trophy reports and entitlement cannot establish that the trophies caused entitlement.', 'The textbook survey measured endorsement of participation trophies, which was associated with greater entitlement and lower competitiveness; it did not establish that receiving trophies caused either outcome.').replace('A survey links reported childhood trophy receipt with later entitlement.', 'A survey links endorsement of participation trophies with entitlement.');p.write_text(s)
patches=[]
def add(id,ch,body,terms=(),refs=''):
 patches.append(dict(id=id,chapter=str(ch),body=body,terms=[dict(term=t,definition=d) for t,d in terms],source=refs))
add('exam2-emotion-universality',7,[
 'The lecture’s New Guinea example elicits facial expressions using scenarios involving bereavement, an unpleasant smell, an impending fight, and arriving friends. This illustrates one research method; the image does not establish a universal recognition percentage.',
 'The assigned textbook distinguishes voluntary cortical expression from more spontaneous subcortical expression using contrasting effects of motor-cortex damage and Parkinson’s disease. It also describes similar spontaneous expressions in sighted and congenitally blind athletes. The lecture’s familiar six-emotion set should be learned as that set; the text also discusses contempt and embarrassment in a broader account.',
 'The textbook’s display-rule studies compare emotional reactions alone versus with strangers, rather than claiming every member of a culture behaves alike. Suppression and reappraisal can both be used by one person; their questionnaire scales are not opposite ends of one scale.'
], [('Voluntary versus spontaneous expression','Deliberately produced and spontaneous emotional expressions can depend on partly different neural pathways.')], 'Emotion & Motivation slides 8–14; assigned textbook pp.245–250')
add('exam2-emotion-recognition',7,[
 'In the posed examples on lecture slide 18, disgust combines a lowered brow, narrowed eyes and nostrils, and a closed mouth; fear combines a raised brow, widened eyes, flared nostrils, and an open mouth. These describe the displayed examples, not a diagnostic rule for reading every person.',
 'The textbook’s Patient S.M. case connects amygdala damage with difficulty recognizing fear and reduced use of information from the eyes. Explicitly directing attention to eyes improved recognition in this case. Case findings and group differences should not be used to infer a diagnosis from one expression.'
],(), 'Emotion & Motivation slide 18; assigned textbook pp.242–243')
add('exam2-emotion-facial-feedback',7,[
 'The textbook’s Botox comparison involved 31 clinic volunteers: 16 Botox recipients and 15 dermal-filler recipients, rather than random assignment to those treatments. The Botox group performed worse on an eye-region emotion task. A separate 95-person experiment compared gel on the face versus arm, with facial gel associated with better identification. Distinguish that comparison from the clinic sample’s self-selection; neither is a personal treatment recommendation.'
],(), 'Assigned textbook Theories of Emotion, pp.236–238')
add('exam2-emotion-theories',7,[
 'The bridge study compared men who selected a frightening suspension bridge with men on a safer bridge. Its results are consistent with misattributed arousal, but self-selection into bridges limits a causal interpretation. The textbook also distinguishes the original epinephrine/confederate study from a later failure to replicate it.',
 'SAME predicts that highly specific bodily signals can support rapid identification, while ambiguous arousal requires more appraisal and can delay identification. Appraisal approaches treat evaluation as ongoing: changing a stimulus’s significance can change the emotional response.'
],(), 'Assigned textbook Theories of Emotion, pp.235–239')
add('exam2-emotion-motivation',7,[
 'The assigned trophy-culture example surveyed 193 college students. Endorsement of participation trophies, not an experimental assignment to receive trophies, was associated with entitlement and lower competitiveness; it was not associated with narcissism in that study. Self-report, self-selection, and sampling limit causal and population conclusions.'
],(), 'Assigned textbook Cognitive and Social Motives, pp.269–271')
add('exam2-textbook-emotion-biology',7,[
 'The insula’s posterior portions are linked with localized bodily sensations, while anterior portions contribute more global feelings. Cingulate regions connect subcortical systems with frontal appraisal and the emotional aspect of pain; basal ganglia contribute movement responses and disgust, while nucleus accumbens contributes reward. These are interacting networks rather than isolated emotion centers.',
 'The textbook uses frontal-damage cases to connect emotion with setting priorities despite relatively preserved general intellectual skills. Its emotion-recognition discussion also compares immediate judgments with culture-dependent interpretations of intensity. Historical lie-detection examples are limited laboratory evidence, not dependable body-language tests or statements of current legal admissibility.'
], [('Anterior cingulate cortex','Participates in conscious threat appraisal and emotional aspects of pain within larger networks.'),('Nucleus accumbens','A basal-ganglia structure implicated in pleasure and reward.')], 'Assigned textbook pp.240–252')
add('exam2-emotion-reconciliation',7,[
 'Slide 19 asks whether animals understand human disgust, but supplies photographs rather than a study procedure or result. An answer requires evidence distinguishing sensitivity to a facial cue, learned avoidance, and attributing another individual’s emotional state. The ZIP alone does not settle that question.'
],(), 'Emotion & Motivation slide 19')
add('exam2-memory-ltm-organization',9,[
 'The HSAM lecture illustration includes a person’s claim about a memory dated to very early infancy. Treat this as the pictured person’s testimonial, not as independently verified evidence for accurate neonatal episodic recall.',
 'The textbook’s Bransford–Johnson example shows how a previously ambiguous procedure becomes understandable and memorable when the schema of doing laundry is supplied. This illustrates how an organizing interpretation can support encoding and retrieval; it is not evidence that every schema-consistent detail is accurate.'
],(), 'Memory I slides 13,24; assigned textbook p.335')
add('exam2-memory2-potentiation',9,[
 'The lecture’s later-synapse illustration depicts more presynaptic vesicle/release symbols, additional postsynaptic receptor/channel symbols, and a larger calcium arrow, alongside the larger response trace. These are qualitative features of the drawing; it does not supply exact counts or show that every form of LTP has an identical mechanism.'
],(), 'Memory II slide 16')
add('exam2-learning2-consequences',8,[
 'The lecture’s dog examples add food after sitting, remove leash pressure after heeling, add a shock after barking, and remove greeting attention after jumping. Classify them respectively as positive reinforcement, negative reinforcement, positive punishment, and negative punishment only if the specified behavior increases or decreases as required by that definition.',
 'The child examples provide a zoo trip after independently cleaning a room, end grounding early after good behavior, and withhold dessert after fussiness. They illustrate positive reinforcement, negative reinforcement, and negative punishment if their corresponding behavioral effects occur. The slide’s time-out label alone cannot establish positive punishment: losing enjoyable activity is negative punishment if hitting decreases.',
 'Escape learning removes an aversive event already happening; avoidance learning prevents it. Both are negative reinforcement if the action increases. The textbook also calls operant conditioning instrumental conditioning and describes superstition when an accidental behavior–outcome sequence is treated as causal.'
], [('Escape learning','An action increases because it ends an aversive event already occurring.'),('Avoidance learning','An action increases because it prevents an aversive event.'),('Instrumental conditioning','Another name for operant conditioning.'),('Superstitious behavior','Behavior maintained by an accidental apparent link with an outcome rather than a demonstrated causal contingency.')], 'Learning II slides 9–10; assigned textbook pp.295–298')
add('exam2-learning2-schedule-rules',8,[
 'The instructor uses fixed widgets-per-pay and varying lever-pull requirements as ratio examples. Biweekly pay and clock-checking are listed as interval analogies; a true operant interval schedule requires the first qualifying response after the interval to earn reinforcement. The hypothetical varying-time payout is VI only under that response requirement; do not generalize it to how ordinary slot machines operate.'
],(), 'Learning II slides 27–28')
add('exam2-learning1-conditioning-types',8,[
 'Imprinting is learning strongly influenced by a sensitive early period. The textbook’s young swans follow an early encountered moving caregiver-like figure, which can be a parent or experimenter; delaying that experience changes the outcome. This fills the earlier gap in the review prompt.',
 'The text calls relatively complex inherited sequences instincts or fixed action patterns: a releasing cue initiates a pattern that tends to run to completion. Nonassociative learning changes responsiveness to one stimulus, as in habituation or sensitization, without requiring learning a cue–outcome or action–consequence association.'
], [('Imprinting','Learning shaped by experience during a sensitive early period, illustrated by early following behavior.'),('Fixed action pattern','A relatively complex inherited sequence released by a cue that tends to continue to completion.'),('Nonassociative learning','A change in responsiveness to a stimulus without learning an association between separate events.')], 'Assigned textbook pp.279–280')
add('exam2-learning1-components',8,[
 'Use the bell in the lecture as a simplified cue example. The assigned textbook’s historical account describes a metronome in Pavlov’s procedure. The conditioning labels depend on learning history and the stimulus eliciting the response, not on whether the cue is a bell or metronome.'
],(), 'Learning I slides 4–7; assigned textbook p.283')
add('exam2-learning1-clicker',8,[
 'Rescorla’s contingency comparison held sound–shock pairings constant while adding unsignaled shocks in some conditions. Conditioning weakened when the sound was a less useful predictor, showing why counting close pairings is not enough to describe learning.'
],(), 'Assigned textbook p.284')
add('exam2-learning1-acquisition-extinction',8,[
 'In the textbook’s inhibition example, a light predicts shock but the light-plus-sound combination predicts no shock. The added sound becomes an inhibitory safety cue. This differs from extinction, which presents the original conditioned cue without the expected outcome.'
],(), 'Assigned textbook p.285')
add('exam2-learning1-aversions-triggers',8,[
 'Garcia and Koelling’s comparison crosses cue type with outcome: rats readily associate taste with illness and audiovisual cues with shock, while the reversed combinations support weaker learning. This pattern demonstrates selective associations rather than an equal ability to learn every pairing.',
 'In the textbook’s drug-context experiment, prior drug experience and familiar versus changed surroundings produced different survival patterns at a later test dose. Conditioned compensatory responses help explain contextual tolerance; these animal findings do not provide a safe-use rule for humans. The conservation application uses food-related cues associated with illness to reduce predation, illustrating aversion learning.'
],(), 'Assigned textbook pp.288–293')
add('exam2-learning1-counterconditioning',8,[
 'Mary Cover Jones’s work with Peter supplies a human counterconditioning example: the feared rabbit was paired with food while its proximity was adjusted. Keep this replacement of an emotional association distinct from rewarding a chosen fearful behavior.'
],(), 'Assigned textbook pp.289–290')
add('exam2-learning2-shaping',8,[
 'Forward chaining builds a sequence from its first step. Backward chaining establishes its final step first, then adds preceding steps. Both join component actions, whereas shaping reinforces closer versions of one target response. Instinctive drift is illustrated by pigs rooting and raccoons making washing-like movements with food-linked coins instead of completing the trained depositing action.'
], [('Forward chaining','Establishing a behavioral sequence beginning with the first step.'),('Backward chaining','Establishing the final step first and then adding earlier steps.')], 'Assigned textbook pp.305–307')
add('exam2-learning2-reinforcers',8,[
 'The textbook distinguishes specific feedback from inflated praise and parental overvaluation from warmth. Interpreting praise findings requires considering the comparison measured and alternatives such as criticism that may not have been measured.'
],(), 'Assigned textbook p.297')
add('exam2-learning2-intermittent',8,[
 'The textbook names persistence after intermittent reinforcement the partial reinforcement effect in extinction. Occasional nonreward during training can make later nonreward less distinctive.'
], [('Partial reinforcement effect in extinction','Greater persistence during extinction after intermittent rather than continuous reinforcement.')], 'Assigned textbook p.303')
add('exam2-learning2-punishment',8,[
 'Significance, immediacy, and consistency of consequences matter when evaluating punishment. A reduction in behavior does not by itself show that the desired alternative was learned. Relief after punishing can also reinforce the person delivering punishment, helping explain why an ineffective interaction may repeat.'
],(), 'Assigned textbook pp.299–300,313–314')
add('exam2-textbook-latent-learning',8,[
 'Tolman’s maze work separates learning the layout from receiving an immediate reward: changed incentives can reveal earlier learning, and a new route toward a goal supports a cognitive map rather than a fixed sequence of turns.',
 'Social facilitation means that others’ presence changes performance; the textbook’s cockroach-maze example contrasts improvement on simple tasks with impairment on more complex tasks. Applied behavior analysis applies learning principles to observable behavior and evaluates change. Tokens are conditioned reinforcers exchangeable for outcomes valued by the learner.'
], [('Social facilitation','Effects of others’ presence on performance, often helping simple or practiced tasks and hindering difficult tasks.'),('Applied behavior analysis (ABA)','Applying learning principles to observable behavior with evaluation of change.')], 'Assigned textbook pp.305–309')
add('exam2-learning2-observation',8,[
 'Imitation means copying a modeled behavior that would be unlikely to occur spontaneously in that context. A society is a group, while culture is socially transmitted information; a meme can be an idea, symbol, or practice, not just an Internet joke. A brief-conversation versus efficient-transaction comparison with a barista illustrates experimental study of everyday social connection.'
], [('Imitation','Copying a modeled action that would be unlikely to occur spontaneously.'),('Culture','Information, practices, and ideas transmitted socially.'),('Society','A group of organisms or people, distinct from the information they transmit.'),('Meme','A socially transmitted idea, symbol, or practice.')], 'Assigned textbook pp.311–314')
add('exam2-memory-working-model',9,[
 'The phonological loop maintains verbal/auditory material; the visuospatial sketchpad handles visual and spatial material. The central executive allocates attention and coordinates processing. The episodic buffer integrates current working-memory contents with long-term knowledge. Repeating a phone number and mentally planning a route therefore emphasize different components.'
],(), 'Assigned textbook pp.324–325')
add('exam2-memory-sensory',9,[
 'Sperling’s partial-report task compared reporting an entire briefly presented letter array with reporting a row cued by a tone. Better performance with a very prompt cue, followed by rapid loss as the cue was delayed, supports a large but fleeting visual store rather than a permanently available photograph.'
],(), 'Assigned textbook p.321')
add('exam2-memory-stm-chunking',9,[
 'The Peterson task used consonant triplets and backward counting to limit rehearsal; performance declined with increasing delay. Reported duration depends on the method, so neither a classic upper estimate nor a newer short estimate is a universal stopwatch for memory.',
 'Chess experts’ recall advantage is much stronger for meaningful game layouts than for randomized positions. That pattern supports knowledge-based chunking rather than a uniformly larger capacity for arbitrary visual material.'
],(), 'Assigned textbook pp.322–325')
add('exam2-memory-encoding-depth',9,[
 'In the textbook’s recognition comparison, semantic encoding questions supported better later recognition than rhyme or visual-font questions. The comparison concerns how information is processed, not merely how long it is looked at.'
],(), 'Assigned textbook pp.326–327')
add('exam2-memory-cues-specificity',9,[
 'The textbook contrasts self-generated retrieval cues with other people’s cues and describes better recall with cues the learner generated. The land/underwater comparison tests matching learning and test contexts. State-dependent retrieval concerns a matching internal state; mood congruence concerns remembering material whose emotional tone fits the current mood.'
], [('State-dependent retrieval','Retrieval influenced by a match between internal states at learning and testing.'),('Mood congruence','Preferential access to material whose emotional tone fits the current mood.')], 'Assigned textbook pp.336–340')
add('exam2-memory2-reconstruction',9,[
 'The textbook distinguishes initial eyewitness-identification confidence from confidence after repeated questioning or later events. Initial confidence can be informative under the studied conditions, while later confidence can inflate. A vivid report alone remains insufficient corroboration. Its sequential-photo discussion contrasts evaluating each person independently with relative comparisons in a simultaneous lineup.'
],(), 'Assigned textbook pp.340–342')
add('exam2-memory2-emotion',9,[
 'Flashbulb memory specifically concerns vivid recollection of the circumstances of learning important emotional news, rather than perfect storage of the whole event. PTSD examples discuss intrusive flashbacks; chronic stress findings include associations with hippocampal changes. Such course examples do not diagnose a person or establish one response to every stressor.'
],(), 'Assigned textbook pp.340–342')
add('exam2-memory2-decay-savings',9,[
 'Motivated forgetting concerns difficulty retrieving unpleasant or threatening material. The chapter distinguishes knowingly withholding a report from proposed repression of access. Confabulation involves confusion between imagined and experienced material; recovered accounts require independent corroboration.'
], [('Motivated forgetting','Difficulty retrieving material related to unpleasant or threatening experiences.'),('Memory suppression','In this chapter’s comparison, conscious withholding of remembered information.'),('Repression','The proposed loss of conscious access to threatening material, distinct from independently verified recovery.')], 'Assigned textbook pp.345–346')
add('exam2-memory2-cortex-alzheimers',9,[
 'Acetylcholine contributes to new encoding, while lower levels during sleep can favor consolidation; more is not uniformly better for retrieval. Glutamate NMDA mechanisms participate in LTP. Caffeine blocks adenosine receptors. GABA-related working-memory associations depend on the systems and task studied and are not a simple causal performance rule.'
], [('NMDA receptor','A glutamate receptor implicated in mechanisms of long-term potentiation.'),('Adenosine and caffeine','Caffeine blocks adenosine receptors; this is a mechanism discussed in the memory chapter, not a study-dose recommendation.')], 'Assigned textbook pp.348–350')
add('exam2-memory2-brain-systems',9,[
 'The H.M./K.F. contrast separates long-term learning difficulty with relatively preserved brief retention from severe digit-span difficulty with some new long-term learning preserved. Such dissociations support distinguishable systems. A separate source-amnesia example preserves chess knowledge while losing how or when it was learned.'
],(), 'Assigned textbook pp.327–328,348')
add('exam2-textbook-memory-research',9,[
 'The assigned retrieval-under-stress experiment used 120 participants: 60 restudied and 60 practiced retrieval, with half of each group later stressed. That gives four cells of 30. Stress reduced later recall in the restudy comparison, while the retrieval-practice group showed no detected decrement. A numerically higher bar is not evidence that stress benefits memory.',
 'The note-taking experiment reported similar factual performance but a conceptual-question advantage for longhand notes in its tested conditions. Processing meaning versus copying verbatim is a proposed mechanism; these findings do not establish that a device determines every learner’s outcome.'
],(), 'Assigned textbook pp.351–354')
add('exam2-textbook-bodily-motives',7,[
 'Cannon and Washburn linked reported hunger with stomach contractions, but hunger after stomach removal shows that contractions are not the whole mechanism. The text distinguishes circulating glucose from glucose available to cells. Lateral-hypothalamic pathways participate in feeding and ventromedial-hypothalamic pathways in satiety, with indirect hormonal effects; the older idea of isolated on/off centers is too simple.',
 'The edition’s Fiji example compares reports before and after increased Western-media access. It supports investigation of cultural influences but is correlational. Its historical prevalence, calorie, and treatment examples should not be used as current medical guidance.'
], [('Lateral hypothalamus','Participates in interacting feeding pathways rather than acting as a self-sufficient hunger switch.'),('Ventromedial hypothalamus','Contributes to satiety regulation through direct and indirect pathways.')], 'Assigned textbook pp.254–262')
add('exam2-textbook-social-sexual-motives',7,[
 'The vole example contrasts partner preference and parenting across species in relation to oxytocin/vasopressin systems. Human desire, romantic attachment, and satisfaction are related but distinct. Hormone and neural correlations do not predict one person’s relationships or orientation.',
 'Approach–approach conflict pits two attractive options against one another; avoidance–avoidance pits two aversive options against one another; approach–avoidance combines costs and benefits of an option. Kenrick’s revision places mate acquisition, mate retention, and parenting above lower priorities, while the chapter questions rigid ordering when people prioritize belonging over safety.'
], [('Approach–approach conflict','Choosing between attractive alternatives.'),('Avoidance–avoidance conflict','Choosing between aversive alternatives.'),('Approach–avoidance conflict','An option combines attractive and aversive features.')], 'Assigned textbook pp.263–274')
# Chapter 10 additions remain in Exam 3.
add('exam3-textbook-concepts',10,[
 'Mental-rotation and mental-scanning tasks show that manipulating an image takes time, with longer represented distances taking longer to scan. Prototypes can be averages that match no actual member and hide category variability; exemplars preserve particular cases but similarity alone can still misclassify. Theory-based knowledge adds explanatory relationships. Category-specific impairments and double dissociations support partly differentiated processing.'
], [('Mental rotation','Manipulating a represented object’s orientation.'),('Double dissociation','Contrasting selective impairments that support distinguishable processes or systems.')], 'Assigned textbook pp.363–367')
add('exam3-textbook-problems',10,[
 'Systems engineering checks intermediate steps as well as the final outcome, helping locate a failure in a complex plan. Self-efficacy is belief in one’s capacity to perform an action. Reflection can help revise a plan, while repetitive brooding can impede progress; neither label implies that all self-focused thought has the same effect.'
], [('Self-efficacy','Belief in one’s capacity to carry out an action.'),('Systems engineering','Evaluating components and intermediate steps within a complex system or plan.')], 'Assigned textbook pp.369–370')
add('exam3-textbook-decisions',10,[
 'The chapter’s framing examples contrast preference for secure outcomes under gains with greater risk acceptance under losses; these are observed tendencies, not inevitable individual choices. Probability neglect gives insufficient weight to likelihood when an outcome evokes strong feeling. Maximizers seek the best option, while satisficers accept an adequate one; stronger objective outcomes can still coexist with greater regret.',
 'Decision accounts distinguish valuation networks, inhibitory-control networks, and salience-related networks. Prefrontal, parietal, accumbens, amygdala, insula, and cingulate contributions overlap rather than forming a single decision center. Peer-context findings in adolescent simulations are conditional research results, not inevitable traits. Rational, intuitive, dependent, avoidant, and spontaneous decision styles can coexist and vary by situation.'
], [('Probability neglect','Underweighting outcome probability when judging an emotionally salient risk.'),('Maximizing','Seeking the best available option rather than one meeting a sufficient standard.')], 'Assigned textbook pp.375–382,405')
add('exam3-textbook-language-structure',10,[
 'Prefixes and suffixes can be morphemes: a plural ending or past-tense ending contributes meaning even though it is not a separate word. Cross-cultural patterns, acquisition sequences, overgeneralization, and neural/genetic evidence support biological contributions without establishing a single gene or isolated module sufficient for language.'
],(), 'Assigned textbook pp.384–387')
add('exam3-textbook-language-learning',10,[
 'During infancy, sensitivity becomes tuned toward native speech contrasts and away from some nonnative contrasts; the chapter emphasizes interaction rather than treating passive exposure as equivalent. Williams/Down-syndrome comparisons illustrate differing language profiles despite similar tested general ability.',
 'Phonological awareness and short-term speech memory contribute to reading. Dyslexia studies describe differing network recruitment, not low intelligence. Spoken and signed languages typically recruit substantial left-hemisphere language systems despite signing’s spatial modality; multilingual languages share networks, with recruitment affected by proficiency.'
], [('Phonological awareness','Awareness of and ability to work with speech-sound structure.')], 'Assigned textbook pp.387–392')
add('exam3-textbook-measurement',10,[
 'For historical ratio IQ, multiply the mental-age/chronological-age ratio by 100. A mental age of 12 and chronological age of 10 gives 120, not 1.2. This historical calculation is distinct from contemporary age-normed scores.'
], [('Historical ratio IQ','(Mental age ÷ chronological age) × 100; distinct from contemporary age-normed scoring.')], 'Assigned textbook Assessing Intelligence, pp.392–393')
add('exam3-textbook-abilities',10,[
 'Factor analysis examines positive correlations among cognitive tasks; a general factor can coexist with specific strengths. The chapter describes fluid reasoning tending to peak earlier than crystallized knowledge, while avoiding a fixed trajectory for every person.',
 'The collective-intelligence study examined varied group tasks and later performance. Its group factor predicted later task performance better than mean or maximum individual IQ in those comparisons. Social sensitivity and more equal participation were associated with performance, but the study did not establish that an empathy intervention causes a better group score. Later marshmallow-test analyses also illustrate how socioeconomic factors can reduce an apparent self-control/success association.'
], [('Factor analysis','A statistical method for examining shared variation among measures.'),('Collective intelligence','A group-level pattern of performance across different tasks.')], 'Assigned textbook pp.393–395')
add('exam3-textbook-intelligence-context',10,[
 'The chapter uses PKU to illustrate how an inherited condition can have outcomes modified by environment; heritable does not mean unchangeable. Entity beliefs treat ability as fixed and incremental beliefs as developable. Historical Flynn trends include slowing or reversals in some cohorts, so a single rising trend is not a universal law.',
 'On a distribution with mean 100 and standard deviation 15, about 68% of scores fall between 85 and 115 and about 95% between 70 and 130. Intellectual-disability severity concerns adaptive functioning and support needs, not an IQ number alone. Gifted test performance is distinct from creative achievement; the chapter’s longitudinal and acceleration findings require attention to selection and comparison groups.'
], [('Entity belief','Viewing an ability as fixed.'),('Incremental belief','Viewing an ability as developable.')], 'Assigned textbook pp.396–405')
add('exam3-textbook-creativity',10,[
 'The baby-video example separates a direct target-word-learning test from correlational exposure findings. The reported direct comparison did not show the promised target-word improvement; observational associations alone do not establish that exposure caused an outcome. Historical product claims and dated public-health advice should not be presented as current recommendations.'
],(), 'Assigned textbook pp.403–405')
# Keep new study summaries concise and authored, rather than transcribing the book.
images=[('202 F26 Emotion and Motivation-image16.jpg','audit-fear-disgust.jpg'),('202 F26 Emotion and Motivation-image9.jpg','audit-ekman-scenarios.jpg'),('202 F26 Emotion and Motivation-image17.jpg','audit-animal-disgust1.jpg'),('202 F26 Emotion and Motivation-image18.jpg','audit-animal-disgust2.jpg'),('202 F26 Memory I-image8.jpg','audit-hsam-testimonial.jpg')]
for src,dst in images:shutil.copy2(Path('work/course-audit/media')/src,site/'assets'/dst)
(site/'course-audit-data.js').write_text('/* Source-checked additions from the October 22 ZIP and live assigned reader. */\nglobalThis.COURSE_AUDIT_DATA='+json.dumps({'date':'2026-10-22','patches':patches},ensure_ascii=False,indent=2)+';\n')
print('Prepared',len(patches),'targeted lesson additions')
