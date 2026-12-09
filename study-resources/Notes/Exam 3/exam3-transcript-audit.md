# Exam 3 transcript audit

Status: The substantive transcript pass is complete. Implementation is planned only; the user has requested no further site edits yet. The completed-pass section and implementation plan below supersede the earlier chronological progress notes. Comparison baseline: GitHub commit d2ea8b8, plus the explicitly recorded uncommitted draft edits.

## Confirmed instructional priorities

- Language, Oct 29: Instructor says not to worry about exact milestone numbers; focus on the sequence. `site/exam3-gap-language.js` recall asks for ages; `site/exam3-gap-fill.js` has an age matching group.
- Development I, Nov 3: Piaget stages: understand sequence and approximate age ranges, not exact numbers.
- Development II, Nov 5: Kohlberg: understand three levels and reasoning; do not memorize the substages or exact ages. Instructor says no need to remember which values were prioritized in criticism; general researcher bias is the key point.
- Social Psychology I, Nov 10: Erikson: know concept of a psychosocial crisis and the two lecture examples, trust vs mistrust and generativity vs stagnation. Instructor says other six are not needed for exam. `site/exam3-gap-development.js` asks questions about other stages and contains a mnemonic for all eight; `site/exam3-gap-fill.js` has eight-stage matching group.
- Social Psychology II, Nov 12: IAT: know basic reaction-time association idea; no need to focus on procedural details.
- Social Psychology II, Nov 12: lecture ended after introducing Milgram and reporting 65% went to the end; instructor promised an email clarifying unaddressed slides. Exam scope for unaddressed slides is provisional until that email arrives. Review sheet excludes text sections 13-10 and 13-11 (Exam 4).

## Current next step

Review the implementation plan below with the user. Do not make further site edits until requested. The instructor scope email is still pending. Earlier pending-read notes below are retained as a chronological record and are superseded by the completed coverage checklist.

## Source transcripts

- `/Users/juliangarfield/Downloads/202 Lecture F26 10.29.26  Language.srt`
- `/Users/juliangarfield/Downloads/202 Lecture F26 11.3.26  Development I.srt`
- `/Users/juliangarfield/Downloads/202 Lecture F26 11.5.26  Development II.srt`
- `/Users/juliangarfield/Downloads/202 Lecture F26 11.10.26  Social Psychology I.srt`
- `/Users/juliangarfield/Downloads/202 Lecture F26 11.12.26  Social Psychology II LECTURE 2.srt`

## Language comparison: initial pass

Compared the Oct 29 transcript (including a second read of the middle section) with `site/exam3-gap-language.js`. This is a substantive initial pass, not yet a complete audit of every other Exam 3 file or the Nov 3 continuation.

- Covered: phoneme/morpheme/grammar, comprehension before production, vocal and manual babbling, animal examples, sensitive-period cases, theory contrasts, bilingual mixed-paragraph errors, three aphasias, stuttering, dyslexia, and Koeser study design and first result. The site also has a Koeser second result; the instructor deferred that part to Nov 3, so verify against that continuation before signing it off.
- Correct the study priority already noted: the lesson recall requests four milestone ages and the quiz asks exact dates, despite the instructor saying to focus on sequence.
- Moon et al.: the instructor emphasizes that the key finding is that newborns discriminate familiar and unfamiliar vowels, rather than memorizing which elicited longer sucking. The site correctly describes the direction, but currently quizzes that direction and doesn't state her emphasis.
- Stuttering: the site says genetic contribution is background and not lecture content because the slide only asks about causes; the Oct 29 transcript explicitly says there is a fairly significant genetic predisposition. Correct the attribution, while retaining the distinction between what she said and supplementary detail.
- The site says passive exposure alone is not enough and conversation beats reading, whereas the instructor describes evidence favoring conversation and live speakers over the compared conditions. Consider softening this to avoid implying passive media or reading have no value.
- The Oct 29 lecture ends during Koeser; Nov 3 starts with its continuation. Do not judge the second result based on Oct 29 alone.

## Working changes (not published)

On branch `exam3-transcript-review` in `/Users/juliangarfield/Documents/Codex/2026-10-21/ple/work/psych-202-github`, updated lesson wording to flag milestone sequence and Erikson exam emphasis, accurately attribute genetic predisposition for stuttering to lecture, emphasize Moon sound discrimination, and soften language about reading/media. Existing exact-age and extra Erikson practice questions and groups remain and need to be addressed to avoid confusing the learner. Automated tests, content audit, progress tests, and build passed; build rerun after a wording fix. These changes are uncommitted and not deployed. The complete five-transcript audit remains outstanding.

## Nov 3 transcript: Koeser continuation and early Development I (partial)

Compared the beginning through the discussion of Piaget's conservation task against the Language and Development gap-fill files. Remainder of the Nov 3 transcript is still pending.

- Koeser Study 2: the transcript confirms the aware condition explicitly pointed out gender-fair language before the reading task. Women used more gender-fair language in both fair-language conditions; men increased in the aware condition. This agrees with `site/exam3-gap-language.js`.
- Proposed improvement: qualify the site's broad takeaway that men "need" awareness: describe this as the pattern in the study, not a universal rule. The instructor explicitly said the researchers were not sure why the genders differed. She also explained demand characteristics as a possible concern when participants are alerted to a manipulation; consider adding this context without asserting it caused the result.
- Development themes, schema/assimilation/accommodation, Piaget stage order, object permanence, egocentrism, and conservation: present in `site/exam3-gap-development.js`, including the lecturer's dog/cat example. Formal age figures should be presented as approximate and not something the instructor requires memorized.
- The concrete-operations transitivity example (Mary taller than John; John taller than Pete) is discussed in lecture. Check the rest of the site for it before treating it as a missing example; it may be useful for applying the concept.

## Nov 3 transcript: remaining Development I

- Piaget criticisms, theory of mind/false belief and temperament are present in `site/exam3-gap-development.js`. The transcript clarifies that theory of mind is not Piaget's own concept and emerges within the preoperational stage; check that distinction is explicit in the lesson.
- The instructor recommended focusing on secure, avoidant, and anxious-ambivalent attachment, and said not to worry about the later disorganized category. The site's recall asks for all four, includes a disorganized term and a dedicated question. Proposed change: mark disorganized as optional background and focus required practice on the first three.
- The video and instructor state approximately 20% of the infants were at each reactivity extreme; the site source says the video could not be watched and calls percentages/procedural details background. Update the attribution where the transcript supports it. Kagan's pattern is probabilistic and responsive to environment; avoid deterministic predictions.
- The instructor's example of false belief uses a crayon box containing candles and Snoopy, while the site uses Sally–Anne. Both illustrate the concept; adding the lecture example would help recognition, after checking for duplication elsewhere.

# Completed transcript pass and consolidated change list

All five supplied transcripts have now been read across the accumulated passes, including the Nov 3 Language continuation, Nov 5 Development I continuation, Nov 10 Development II continuation, and Nov 12 Social Psychology I continuation. This section supersedes earlier pending-read statements. This is a content comparison with the local Exam 3 source, not verification of textbook accuracy or the instructor's future scope email. Transcript errors and uncertain instructor recollections should not automatically overwrite accurate source material.

## Coverage checklist

| Transcript | Substantive material checked | Result |
|---|---|---|
| Oct 29 Language | language units, comprehension/production, milestones, babbling/ASL/birds, sensitive period, Moon, deprivation cases, social interaction, three theories, adult bilingual errors, aphasias, stuttering, dyslexia, Koeser setup/first result | Major topics covered; priority and attribution adjustments above; bird-sonogram explanation could be richer |
| Nov 3 Development I | Koeser awareness result and demand characteristics; three developmental debates; schemas; Piaget stages/tests/criticisms; false belief; temperament/Kagan and cross-fostering; Ainsworth patterns | Major concepts covered; missing lecture examples/context and attachment-scope correction listed below |
| Nov 5 Development II | Harlow/contact comfort/secure base; RAD; parenting dimensions/styles; marshmallow test; toy preferences/vervets/rough play/CAH; adult toy-selection clip/Bem; moral dilemmas/Kohlberg; adolescent brain/risk/emotion; Erikson trust | Covered broadly; secure base, treatment improvement, exact neural result and examples need attention |
| Nov 10 Social Psychology I | Erikson generativity; life and marital satisfaction graphs; aging/fluid/crystallized; attribution and six errors; attitude formation/twins; dissonance; ELM; fear appeals; Nyhan setup/results/perseverance/backfire | Major topics covered; marital-status interpretation conflict, dissonance emphasis and lecture-specific study details below |
| Nov 12 Social Psychology II | Nyhan recap; prejudice/stereotypes/confirmation/category formation; in-group bias/Robbers Cave; social desirability/IAT; stereotype threat/golf; norms/conformity/Asch/Zimbardo; benefits of conformity; compliance techniques; Milgram setup/65% | Covered broadly; Robbers Cave nuance, Asch reasons/statistic, stereotype-threat clip, implicit-bias change examples, and scope distinction below |

## Changes to plan later: high priority

1. **Life satisfaction by marital status conflicts with the lecture interpretation.** Nov 10 instructor explicitly says categories are relatively similar and marital status does not drive life satisfaction to a large extent. She suggests adjustment after separation or bereavement as a possible explanation. `site/exam3-gap-development.js`, `dev-adulthood`, currently teaches a ranking (married highest, divorced/separated lowest), includes an order to memorize, term and quiz questions on that ranking. Flag this conflict and teach the instructor's takeaway for lecture study, while retaining the graph for context; do not silently claim the graph shows no numerical differences. Check the actual slide before choosing the final wording.
2. **Emotion-task neural result.** Nov 5: amygdala activity was similar in teens and adults; frontal activity was higher in adults, who identified expressions better. `dev-adolescence` instead says teens rely more on amygdala and its quiz reinforces that. Replace this with the actual comparison the instructor explained, including feedback and recall/card derivatives.
3. **Erikson scope.** Required lecture examples are trust/mistrust and generativity/stagnation, plus the meaning of a psychosocial crisis (a developmental challenge, not necessarily an emergency). Remove or make optional the other six stages in required practice, including terms/cards, questions and the eight-stage group. Explain reliable caregiving/trust and meaningful contribution/legacy/generativity rather than just naming them.
4. **Exact ages and Kohlberg substages.** Instructor de-emphasizes exact Language and Piaget ages; Kohlberg's three main levels, not six numbered substages or ages, are the priority. Keep approximate timelines for context and adjust exact-number recall/questions accordingly. Kohlberg's bias criticism is about privileging certain values; memorizing justice-versus-caring specifically was explicitly unnecessary.
5. **Attachment scope.** Nov 3 says focus on Ainsworth's first three styles; disorganized is later and de-emphasized. Mark it as optional rather than making it a required fourth answer.
6. **Social Psychology II stopping point.** Nov 12 ends after basic Milgram procedure and 65% result. Variations in obedience, Abu Ghraib, deindividuation/dehumanization and working-in-groups topics occur in the supplied slides/review sheet/site but were not delivered in the supplied transcript. Preserve them pending the promised email; do not infer that they are excluded. Mark delivered versus slide/review material clearly if needed.

## Changes to plan later: missing explanations or useful lecture examples

- **Secure base** (Nov 5 Harlow): comfort from a caregiver allows exploration; frightened infant returns for reassurance and then explores again. This named concept was not found in any `site/exam3*.js` source search. Add it to attachment/Harlow rather than merely saying comfort beats food.
- **RAD improvement** (Nov 5): current `dev-attachment` emphasizes that later care cannot fully undo early deprivation. Add the instructor's positive point that intensive behavioral intervention and supportive adoptive caregiving can substantially improve relationships. Do not treat institutionalization as proof that every adopted child develops RAD, or equate RAD with an ordinary avoidant attachment classification.
- **Authoritative parenting** (Nov 5): instructor identifies warm support plus structure as particularly effective. The four dimensions/styles are covered; verify this takeaway is stated explicitly in the assembled lesson.
- **Kagan distribution and environmental change** (Nov 3): roughly 20% high reactive, 20% low reactive, majority between; Lisa became less shy by seven. Cross-fostering infant monkeys between mothers illustrates environmental effects despite predispositions. The named cross-fostering concept is absent from the Exam 3 source search. Include the design and interpretation, without turning uncertain remarks about whether bold children ever become shy into a universal fact.
- **False-belief clip** (Nov 3): crayon box actually contains candles; Snoopy did not see it opened. Younger child says Snoopy expects candles and even reports that their own earlier expectation was candles; older child distinguishes past belief/other's belief from reality. Site teaches Sally–Anne instead. Add the actual classroom clip as an example and explicitly credit theory of mind to later researchers rather than Piaget. Searching Exam 3 files found no crayon/candle example.
- **Concrete reasoning example** (Nov 3): Mary taller than John, John taller than Pete; concrete-operational children benefit from physical representations. Add if useful for applying concrete versus formal operations; the existing conservation example already covers the broad distinction.
- **Koeser demand characteristics** (Nov 3): deliberately alerting participants to the manipulation is unusual because they can respond to perceived researcher expectations. No named demand-characteristics passage was found in Exam 3 sources. Describe this as the methodological context, not a proven explanation of the gender difference. The instructor said the reason for the difference was uncertain; qualify broad claims that men always need awareness.
- **Adolescent risk** (Nov 5): judgment of risky behavior versus believing oneself immune to consequences is already covered well; retain it.
- **Twins and attitudes** (Nov 10): lecturer's specific evidence was similarity between identical twins raised apart. Site instead gives identical-versus-fraternal comparison. Add the actual lecture comparison with careful inference (consistent with genetic influence, not proof that attitudes are genetically fixed).
- **Cognitive dissonance** (Nov 10): explain both changing one's evaluation and reinterpreting/rejecting external information. Instructor emphasizes preserving an existing positive opinion of the accused friend by rejecting the accusation as the more likely response in that example. Site's generic statement that reduction often changes attitudes needs this nuance. Accusation is not proof of guilt.
- **Fear appeals** (Nov 10): class emphasis was limited effectiveness through defensive avoidance and perceived personal immunity, with a connection to just-world reasoning. Site adds the broader claim that actionable messages work better. Label that as supplementary/textbook context, and do not present the instructor's general claim as settled scientific evidence about every fear appeal.
- **Nyhan disease-image anecdote** (Nov 10/12): parents reportedly misread photos of children ill from disease as vaccine harms; this is how the instructor illustrated backfire. Site covers the study's main quantitative findings but not this memorable example. Add as an instructor-described anecdote, distinct from the published outcome. Avoid claiming all skeptical parents were unchanged in every measured belief: the site already correctly distinguishes belief correction from vaccination intention.
- **Robbers Cave nuance** (Nov 12): instructor says integrating social activities reduced hostility somewhat; superordinate goals reduced it much more. `social-prejudice` says shared social activity did not help and contact does not undo it. Amend to the relative difference, rather than an absolute no-effect statement. Keep the staged water-supply problem and need for cooperation.
- **IAT interpretation and change** (Nov 12): reaction-time patterns may differ from a person's explicit beliefs, including in the test developers. Positive exemplars and supportive contexts were described in the clip as reducing immediate bias. No positive-exemplars phrase was found in Exam 3 sources. Add the lecture example; use wording about associations, not a diagnosis of someone's character or an absolute guarantee that the test eliminates every measurement bias.
- **Stereotype threat golf clip** (Nov 12): framing the same golf task as natural athletic ability favored Black participants relative to White participants; framing it as sports strategic intelligence reversed the pattern. Instructor stresses one need not personally endorse the stereotype for its salience to affect performance. No golf/strategic example was found in Exam 3 sources. Add as the lecture/video example, carefully framed as that study's result, not a general ability difference.
- **Asch statistic and reasons** (Nov 12): clip reports conformity on 37% of critical trials. Instructor's later shorthand sounds like percentage of people; distinguish trial-level percentage from the site's supplemental 75% ever-conformed statistic. Add the two reported reasons: doubting one's judgment versus knowingly going along to avoid conflict/social exclusion. The 37% detail is not found in Exam 3 sources. Do not add a numeric drill unless needed; the reasoning is the important distinction.
- **Stanford prison study** (Nov 12): transcript has a tentative six-week planned duration, likely an instructor recollection/transcription issue, whereas the site gives planned two weeks/stopped six days. Do not replace the site's accurate historical duration just to match that uncertain remark. Focus on the lecture's role-conformity takeaway and retain methodological caveats.
- **Compliance versus persuasion** (Nov 12): instructor explicitly distinguishes obtaining behavior from changing attitudes. The site defines requests and persuasion separately; make the contrast explicit if adding practice. Small-then-large and large-refused-then-moderate examples are already covered.
- **Milgram** (Nov 12): basic deception, teacher/learner roles, escalating purported shocks, authority's instruction to continue and 65% maximum are covered. Preserve the distinction between actual harm and participants' beliefs. More detailed variables belong to slides/reading pending email.

## Source and completeness verification

The audit compared transcript content with `site/exam3-gap-language.js`, `site/exam3-gap-development.js`, `site/exam3-gap-social.js`, the gap-fill assembly/groups, and targeted searches across all `site/exam3*.js` files. Broad topics are already represented; the main changes are instructor priorities, missing examples, attribution, and conflicting interpretation. A keyword absence alone does not prove a concept is wholly absent: recheck assembled lessons and other phrasing during implementation. No new site edits, commits or deployments were made during this completed pass. Earlier local uncommitted drafts remain and are not a finished implementation.

Follow-up before any site implementation: reconcile duplicated old/new lesson text, questions, generated terms/cards and groups so scope guidance is consistent; verify graph against slide where lecture interpretation differs; incorporate the instructor's scope email when available. No transcript-only audit can establish the completeness of that future scope clarification.

## Timestamp index for checking findings

Timestamps locate the start of a matching passage; allow adjacent cues for full context.

- 202 Lecture F26 10.29.26  Language.srt · 00:10:18,710 · actual numbers

- 202 Lecture F26 11.10.26  Social Psychology I.srt · 00:05:08,390 · other six

- 202 Lecture F26 11.10.26  Social Psychology I.srt · 00:06:43,980 · doesn't really seem

- 202 Lecture F26 11.12.26  Social Psychology II LECTURE 2.srt · 00:26:03,070 · superordinate goals

- 202 Lecture F26 11.12.26  Social Psychology II LECTURE 2.srt · 00:55:20,870 · 37%

- 202 Lecture F26 11.12.26  Social Psychology II LECTURE 2.srt · 00:45:44,810 · sports strategic intelligence

- 202 Lecture F26 11.3.26  Development I.srt · 01:13:17,990 · not worrying about that category

- 202 Lecture F26 11.3.26  Development I.srt · 01:02:14,570 · cross-fostering

- 202 Lecture F26 11.3.26  Development I.srt · 00:05:20,560 · demand characteristics

- 202 Lecture F26 11.5.26  Development II.srt · 01:08:26,120 · same amount of activity

- 202 Lecture F26 11.5.26  Development II.srt · 00:07:11,190 · secure base

# Implementation plan (reviewed; not yet implemented)

## Scope decision from user

Only the portions of videos shown during class are examinable. Treat spoken video passages in the supplied transcripts plus the instructor's follow-up as evidence for those portions. Do not expand notes from the full linked videos or assume that unplayed segments are required. Transcripts do not establish every visual detail, so use supplied slide figures for visuals and avoid inventing observations. A link to a full video can remain an optional revisit link, clearly identified as longer than the class excerpt where applicable.

## Recommended learning experience

Use the existing Exam 3 navigation. Update the relevant lessons in place rather than creating another transcript tab or five long lecture summaries. Each affected lesson should give the concept, a short classroom example, the takeaway, and a focused application question where it adds a distinct skill. The example can be introduced as "Shown in class" within the existing lesson paragraphs. Keep sources concise: lecture date and timestamp, plus slide reference where applicable. Make transcript-derived material searchable through the existing notes search.

Place instructor emphasis beside the content it affects: approximate ages as context; sequence and application in recall/practice; three main Kohlberg levels; two Erikson examples; three emphasized Ainsworth styles. Retain out-of-scope detail only as clearly optional reference where useful, without making it a default quiz, card, matching group, or lesson-completion requirement. Avoid adding an entire enrichment feature solely to retain a few excluded drills; removing those drills from the active pool while keeping old progress records is simpler.

For videos, add only the concrete class excerpts: crayon/candle false belief, Kagan and cross-fostering, Harlow secure base, the adults' gendered toy choices, golf-task stereotype threat, IAT exemplars, Asch's two reasons for conformity, and the moral-dilemma reasoning example. Integrate within the existing topic rather than duplicating every video as a separate lesson. The marshmallow and babbling lessons already capture their core clips; enrich only where a distinct missing explanation is identified.

## Order of work

1. Resolve factual/interpretive conflicts first: emotion-task brain activity; life-satisfaction graph against the actual supplied slide and lecture; Robbers Cave partial versus larger reduction. Keep claims about lecture interpretation distinct from numerical graph values and broader research. Review the existing local draft edits as part of this work rather than assuming they are complete.
2. Align required study scope across all surfaces: lesson prose/model answer, terms/cards, recall, quizzes and feedback, groups, diagrams and review-sheet links. De-emphasized exact ages should stop being the thing a question tests. Erikson/disorganized background should not remain in compulsory practice under another surface.
3. Add the missing explanatory examples and class-video content. Prioritize secure base, treatment improvement in RAD, false belief, Kagan environment, golf framing, Asch reasons, and identical twins raised apart. Add demand characteristics and the qualified Nyhan anecdote as context; do not elevate them above the main review-sheet outcomes.
4. Update coverage/source wording. `site/exam3-study.js` currently says the clips could not be watched for the audit in both Practice and Course map. Replace with an accurate statement that the portions shown in class were reviewed through lecture transcripts; full linked videos were not audited. Update obsolete "background only" attributions supported by the transcripts. Do not claim visual verification from captions.
5. Keep unfinished Social Psychology II slides/review topics available pending the instructor email. A short coverage note should explain what the transcript reached. User's video-only scope clarification does not automatically exclude unlectured slide or textbook material.
6. Validate the assembled Exam 3 material and browser behavior, then seek authorization before committing to main and deploying, consistent with the user's standing preference.

## Source locations and propagation

- `site/exam3-gap-language.js`: milestones, Moon emphasis, stuttering attribution, Koeser caveat/demand characteristics, social interaction wording.
- `site/exam3-gap-development.js`: Piaget recall, false-belief example, temperament/cross-fostering, Harlow secure base/RAD improvement, parenting takeaway, Kohlberg emphasis, adolescent brain result, Erikson focus, life-satisfaction interpretation.
- `site/exam3-gap-social.js`: twins, dissonance, fear appeal qualification, Nyhan anecdote, Robbers Cave, IAT context, stereotype-threat clip, Asch reasons/statistic.
- `site/exam3-gap-fill.js`: repairs to earlier lessons and figure interpretations can override source text. In particular, its `bodyFixes` for `exam3-lecture-9` and `figureAnswers` for `exam3-figure-satisfaction-status` repeat the marital-status ranking. Update these along with the detailed lesson; review groups for age/Erikson/attachment scope.
- `site/exam3-figures.js`: inspect original diagram prompts, explanations and questions for consistency with corrected figure answers. Do not remove valid supplied images merely because a caption needs qualification.
- `site/exam3-study.js`: source/coverage notices, question/card eligibility handling if needed; avoid changing unrelated study features.
- `site/exam3-lectures.js`, `site/exam3-social2.js` and textbook integration: inspect final assembled text for duplicate or contradictory old claims. Preserve relevant textbook notes and existing review-sheet navigation.

## Progress preservation and technical constraints

The gap-fill assembler currently generates question IDs from position (`lessonId-qN`) and term/card IDs default to position (`lessonId-cN`). Removing or inserting items mid-array would assign old history to a different item. Existing lesson IDs and unchanged item IDs must stay stable. Freeze existing question/card identities before changing array order, or explicitly identify new/retired items and keep legacy identities mapped. Substantively replaced questions should receive a new ID so earlier answers are not counted as mastery of a different question. Keep retired records in saved history without including them in active accuracy totals.

Question/card scope is currently inherited from the whole lesson, rather than respected per item, and the enrichment control is empty. A scope flag on an individual question alone will therefore not accomplish exclusion. Choose the smallest coherent implementation: remove excluded items from the active arrays while preserving their original IDs for remaining items; keep optional facts as reference text. If item-level optional practice is added, carry eligibility through both question and card assembly and verify all views, including lesson completion, respect it. Group and diagram views need explicit content review because they do not share that filter.

## Acceptance checks

- Every consolidated audit finding gets an implementation disposition: changed, already covered, optional context, pending slide/email clarification, or intentionally omitted with a reason.
- Required practice never asks for the other six Erikson stages or disorganized attachment, and milestone recall tests order/general timing rather than exact dates.
- Lessons, terms/cards, recall model answers, question feedback, groups, figures and review links agree on the corrected claims.
- Existing progress stays attached to the same concepts; new questions appear as new; retired questions do not distort current accuracy; cloud history remains intact.
- Only class-shown video content is presented as required, with explicit source dates/timestamps where available; no claim to have inspected unshown full videos.
- Run existing tests, content checks, progress checks and build after implementation. Inspect Exam 3 Learn, Practice, Cards, Groups, Diagrams, Notes, review-sheet links and coverage notices in the browser. These checks validate implementation behavior, not instructor exam weighting.
- Before publishing, verify what is actually committed and deployed; current draft edits and generated build output remain local. No publication is authorized by this planning-only request.

## Implementation completed locally — November 13

Implemented as `site/exam3-transcript-review.js` after the existing content assembler, with small earlier draft wording corrections retained. No main commit or deployment yet.

Decisions: retain all current top-level tabs and main sections, because the supplied review sheet supports lecture, textbook and later Social Psychology II topics. No separate transcript tab or new duplicate lessons. Keep the two satisfaction graphs distinct; use the instructor's broad-similarity takeaway while retaining descriptive graph interpretation and avoiding causal inference. Use the actual classroom neural comparison and Robbers Cave nuance. Preserve valid historical study details rather than copying tentative duration recollections. Keep later Social Psychology II slides pending email; the user's restriction applies to video excerpts.

Added classroom explanations/examples to relevant existing lessons. Removed de-emphasized exact-age, extra Erikson and disorganized-attachment drills/cards from active study. Included source qualifications for Koeser, fear appeals, Nyhan and IAT. Updated groups and repeated figure/early-lesson claims. Video links remain revisit resources, with accurate notices that only class-shown portions are required.

59 lessons, 270 questions, 182 cards, 17 groups, 10 figures, 15 linked clips remain. The 92 review-sheet prompts still resolve to lessons. Existing retained question/card identities are explicitly checked after final assembly, with new questions assigned fresh IDs. Existing saved history is not rewritten. Automated tests, content audits, progress tests and build passed; final assembled audit rerun after including the new script. No visual browser QA performed in this pass.

## Relevance decision after section review — November 13

Re-read the full instructor review sheet against the 59 assembled lesson titles. All current main topic families have an Exam 3 scope basis; the section count reflects overlapping summaries, detailed lessons and textbook topic breakdowns, rather than 59 distinct required units. Consolidate duplicates without treating their unique assigned content as dispensable.

Keep Language within textbook section 10-3; exclude thinking/decision-making 10-1/10-2 and standalone intelligence 10-4. Keep Development Chapter 11, including prenatal risks, newborn reflexes/senses, motor development and Vygotsky: these are explicit textbook prompts despite limited lecture time. Keep adolescent/late-life fluid-versus-crystallized discussion because it is directly part of Development; this is not permission to add the excluded intelligence chapter. Keep Social Psychology sections 13-1 through 13-9, including first impressions, culture, persuasion, prejudice reduction, attraction, mere exposure, attitude alignment, Sternberg and relationship maintenance/endings: these are explicit text prompts.

Keep Milgram variations, Abu Ghraib, deindividuation/dehumanization and group processes provisionally: all have explicit review-sheet prompts. Lack of delivery in the supplied Nov 12 transcript is not an exclusion; pending instructor email may amend scope. Exclude the separate text sections 13-10 and 13-11 on cooperation/competition/helping/aggression. Robbers Cave competition remains required as an explicitly named study, rather than dropping it merely because competition also occurs in excluded text.

The review sheet asks broadly about eight Erikson stages and four attachment patterns, but the instructor's later/more specific oral guidance narrows lecture emphasis to two Erikson examples and three Ainsworth patterns. Keep that specific guidance visible; background reference may retain more detail without drilling it. Review sheet questions about when milestones occur warrant broad developmental timing even where exact numbers are de-emphasized. Videos are restricted to portions shown in class per the user's clarification.

Conclusion: remove no additional topic family solely from this review. Merge overlapping sections when authorized; distinguish optional supporting examples, approximate ages and supplemental historical facts from required learning objectives. The review sheet explicitly says its questions are non-exhaustive, so it supports relevance of topic families without guaranteeing every sentence or numerical detail is examinable. Current external/background examples require case-by-case restraint during consolidation.

## Section consolidation prepared locally

Branch `exam3-consolidated-sections`: reduced navigation from 59 lessons to 28 focused sections. Kept unique textbook topic sections, folded brief lecture overviews into expanded lessons, and distributed omnibus textbook prompt packs to the focused topics. Old lesson aliases preserve review-sheet and navigation targets. All 270 active question identities and 182 card identities remain unchanged; 92 review prompts still resolve. No stored events rewritten. Composite completion requires constituent completion or attempted practice rather than blindly crediting an expanded lesson. Automated tests, final assembly identity/coverage audit, progress tests and build pass. Visual browser review not performed. Main merge/deployment still awaits user approval.

## Instructor email supplied November 14 — scope now resolved

The user supplied the instructor's post-Nov.12 email. Slides through 24 remain assigned, including textbook information. Groupthink Slides 25–29 are explicitly excluded. Everyone must watch Nov.12 LECTURE 1 from 1:07:11 through the end (through Slide 16), the Slide 17 linked clip and read the CNN Abu Ghraib article before the exam; the general class-video-only restriction has this explicit assignment exception. Recording segment not supplied or reviewed. CNN URL fetch was restricted, so no article-summary claims were added. Wikipedia page opened; site links directly to assigned Language section without introducing additional examples beyond the email.

Local branch `exam3-instructor-scope` adds final scope assembly: removes groupthink from active notes/terms/practice/groups, annotates its preserved original review-sheet prompt as excluded, retains the existing group-process section for facilitation/loafing/polarization, adds victim as well as perpetrator deindividuation and retires two narrow conflicting questions, adds catch-up instructions/resources in Coverage. No lesson IDs or remaining item IDs rewritten. Tests/content audit/progress tests/build pass. Not yet committed to main or deployed.

## Article incorporated and update published

Student supplied the CNN article text (updated March 9, 2026). Added a concise factual case summary and conceptual connections, distinguishing facts from psychological interpretations and noting Darby's reporting as an example of resistance. No timeline/date memorization requirement invented. Changes committed to GitHub main as 1351a99; checks/build passed. The newly assigned recording segment remains unreviewed because its content has not been supplied. Deployment saved as version 35.

## Redesign reviewed and published — November 14

Reviewed origin/redesign-and-features (9fb717f), including Today dashboard, mock scoring, dark theme, answer-option rebalancing and new Nov.12 notes. Checked newly available `/Users/juliangarfield/Downloads/202 Lecture F26 11.12.26  Social Psychology II.srt` from approximately 1:07 through the end against the added obedience/peer/deindividuation notes. Existing tests, content/progress audits and build passed (290 active questions). Local browser checked using offline preview: Today, dark theme, answer selection without immediate feedback, and mock scoring. This does not verify authenticated cloud sync visually. Merged/pushed main 9fb717f; published version 36. Site remains 28 sections; groupthink exclusion retained.
