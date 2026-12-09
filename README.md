# Psych 202 Study Lab

Published site: https://psych-202-exam-study.juliangarfield.chatgpt.site

The editable site is in `site/`, with access handling in `worker/`. `dist/` contains the deployment build. The site uses the existing ChatGPT account sign-in and progress sync.

## Development

Use Node.js to run:

```sh
npm run test:content
npm run test:progress
npm test
node scripts/build-offline.mjs
npm run build
```

The standalone local study copy is `site/offline.html`. Account sign-in and syncing require the hosted service.

## Content

Includes the October 22, 2026 audit of all five Exam 2 slide decks, 87 review prompts, and assigned textbook Chapters 7–10. Chapter 10 is separated into Exam 3. Excluded motivation material remains optional. Assigned video contents have not been fully audited.

`site/exam2-gap-fill.js` (October 22) appends 7 lessons and 70 practice questions for review-sheet prompts that had thin or no question coverage. It changes no existing lesson, question or ID. Content marked "background research" goes beyond the supplied slides.

`site/exam3-gap-fill.js` (November 12) audits Exam 3 against the five lecture decks and the instructor review sheet. With its data files (`exam3-gap-language.js`, `exam3-gap-development.js`, `exam3-gap-social.js`) it appends 24 lessons and 221 practice questions, adds 14 recall groups and all 15 assigned clips, links every review-sheet prompt to a lesson, and replaces filler distractors on 17 earlier questions. Existing lesson and question IDs are unchanged. Study results not written on the slides (Moon 2013, Gollan 2014, Koeser 2015, Nyhan 2014) were checked against the published abstracts. Content marked "background research" goes beyond the supplied slides. The assigned clips and the eText were not available for this audit. `node scripts/audit-exam3.mjs` checks the structure.

`site/exam3-nov12-lecture.js` (November 14) rewrites the two Social Psychology II sections and extends the prejudice section from the complete November 12 class transcript, including the required segment from 1:07:11 to the end, and adds the assigned CNN Abu Ghraib article. `site/exam3-balance.js` rewrites answer options so length no longer gives the answer away: the correct answer had been the longest option in 52% of Exam 3 questions and is now the longest in about a quarter, with correct answers and distractors the same average length. Question IDs, prompts and correct answers are unchanged, and `scripts/audit-exam3.mjs` checks all of this.

## Design layer and shared features (November 14)

`site/design.css` loads after `style.css` and re-skins every exam space; layout behaviour stays in `style.css`. The look borrows from the answer sheet: each exam keeps its own ink colour (set in `exam-spaces.js`), answer letters are bubbles that fill in, the progress strip is a track with one mark per section, and flashcards are ruled index cards. Type is Archivo (interface, condensed for headings) and Literata (reading), self-hosted in `site/assets/fonts` so the offline copy matches; the Google Fonts request is gone. A dark theme hangs off `:root[data-theme="dark"]` and follows the system setting until the header switch is used.

`site/features.js` adds the theme switch, the section track, and keyboard shortcuts (A–D or 1–4 answer, arrows move through a session, Space turns a flashcard, `/` searches, `?` lists them) for all exams. Exam 3 also gains, in `exam3-study.js`: a Today tab (countdown, sections per day, weak spots, next steps), a mock exam (25 or 50 questions, answers hidden until scored, results by unit), and weak-spot practice. The review sheet has a saved "I can answer this" bubble per prompt; those marks ride on the existing lesson-review event with ids starting `exam3-prompt-`, so they sync without a schema change and are ignored by lesson counts.

The sign-in and access pages served by `worker/` are unchanged.

Sites project: `appgprj_6abc330e6534819199785fbb210e759b`.

## Ask Study Lab (December 8)

`site/assistant.js` adds a toggleable sidebar to every exam space: a right-hand drawer on desktop, a full-screen sheet on phones. It posts the question, the selected exam, the open lesson and up to two short earlier turns to `/api/assistant/ask`.

The Worker requires an **approved** membership for that route, even while enforcement is off, and rate-limits each visitor. It searches a corpus that `scripts/assistant-corpus.mjs` builds from the lesson notes, textbook summaries and instructor scope notes. Results from the open lesson rank first. The corpus is embedded in the Worker and is never served as a file. The offline edition leaves the sidebar out.

**AI answers (Groq free tier).** When at least one passage matches, the Worker asks Groq's `openai/gpt-oss-120b` for a short answer using only those excerpts (`reasoning_effort: low`, at most 900 output tokens, `service_tier: on_demand`).
- If that model is rate-limited, over its token limit or failing, the Worker uses `openai/gpt-oss-20b`. If both are unavailable, it returns the matching passages instead.
- Every `[n]` in an answer links to the lesson that excerpt came from, and invalid numbers are removed. If the excerpts don't answer the question, the model says so. Questions with no matching passages never reach Groq.
- Identical questions in the same exam and lesson context are cached for 12 hours, and simultaneous duplicates share one call.
- At most two Groq calls run at once per Worker instance. A model cools down after a 429 for as long as `retry-after` asks, and is skipped while the `x-ratelimit-remaining-tokens` header shows too little left.
- Fair use: 10 AI answers per visitor per 10 minutes and 60 per day. These limits are per Worker instance, so treat them as approximate.
- Only the redacted question (emails and long numbers removed), short history and excerpts are sent. Names, emails and site IDs never are. The sidebar tells visitors that Groq processes their questions.

Set the key as the `GROQ_API_KEY` Sites runtime secret. Never put it in source or browser code. Without it, the sidebar shows passages only. Use a Groq **free** account with no payment method: paid usage requires upgrading to the Developer tier, which needs a payment method. Groq does not retain API inputs by default; Zero Data Retention can be enabled under Data Controls.

**Measured on the free account (December 8).**
- Each model has its own quota: 1,000 requests/day and 8,000 tokens/minute (from Groq's headers and a real 429), plus 200,000 tokens/day per Groq's documentation. The daily token limit isn't reported in headers and wasn't exhausted to test it.
- A typical answer uses about 950 tokens (about 840 prompt and 110 output); the range was 580–1,250.
- That gives roughly 210 answers a day on 120b and 215 on 20b, about 400+ in total. Repeats are served from the cache, and passage-only replies cost nothing.
- Groq responded in 0.25–0.9 s.
- The account's 429 message offers an upgrade to the "Dev Tier", which confirms it is on the free tier.

To check against the live API, put `GROQ_API_KEY=...` in the untracked `.env` file and run `node scripts/verify-groq.mjs`. It prints real answers, citation checks, fallback behaviour and the account limits Groq reports in its headers.
