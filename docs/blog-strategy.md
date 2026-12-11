# Blog strategy and first schedule

Issue: #557. Status: **proposal**. The cadence and the topic list below wait for owner approval. Nothing here is live.

## Who the blog is for

- Curious readers and new learners who saw a headline ("quantum advantage", "new qubit record") and want to know what it means.
- Students and engineers who want one checked source and one clear caveat, not a press release.
- Many readers are not native English speakers. Plain words, short sentences.

## What the blog does that lessons do not

| Lessons | Blog |
|---|---|
| Teach one idea, stay true over time. | Put one news item, result or belief in context. Dated. |
| Three levels, a lab, a Guess. | One page, one question, a short answer first. |
| Rarely change. | Can carry a dated correction note. |

A post is a doorway into lessons. Every post links to at least one built lesson, so a reader can go from "what happened" to "how it works".

## Post types

Each type is tied to lessons. A post links only to built lessons (files in `src/content/stops/`).

1. **What this result means.** One paper or announcement. What was done, what it does not show, the classical comparison. Links the lessons that explain the idea. Examples: topics 5, 6, 9, 10.
2. **Myth vs fact.** A belief people really hold, then the counterexample. Same rule as the lesson `myth`: no strawman. Links the lesson that holds the proof. Examples: topics 2, 4.
3. **Milestone explainer.** A standard, a record or a cost estimate, read line by line. Says what the number counts and what it leaves out. Examples: topics 1, 3, 7, 8.
4. **New lesson note.** Short post when a new lesson ships: what it teaches, who needs it first. Only when a lesson is built. Not scheduled yet.

## Topic pipeline

**Where ideas come from**

- New papers on arXiv and in journals, in fields we teach.
- Hardware and error-correction results from the groups that did the work.
- Standards bodies (for example NIST).
- Our own lessons: a lesson with a strong myth or lab is a post candidate.
- Reader questions, once the site has a way to collect them.

**From idea to post**

1. **Idea.** Anyone (owner or agent) proposes it with a source link and the lessons it would link. An idea alone is not a ticket.
2. **Owner approves the topic and date.** The owner decides scope and order.
3. **Ticket ready.** One GitHub issue per post: scope, acceptance criteria, sources, linked lessons, target date.
4. **Pre-work challenge.** The independent observer checks the claim list, the science and the sources before writing starts.
5. **Draft.** The AI writer agent writes `src/content/posts/<slug>.md`. Answer first. Every fact has a primary-source link at the exact place. Preprints marked. Recent results dated. No hype.
6. **Science check by the writer.** Each theorem, formula or number is proved or checked against the source body, as in AGENTS.md Science. A claim we cannot source is cut, not guessed.
7. **References.** Every source goes in `docs/references.md` and passes the reference gate (free, exact location, no doi.org or home page).
8. **Independent review.** An observer that did not write the post reviews the exact commit: science, sources, links to lessons, tone, no invented users or press. PASS or FAIL on the full SHA, as in AGENTS.md.
9. **Checks.** `npm test`, `npx astro build`, reference check, real-browser check of the post page.
10. **Merge and publish** under the AGENTS.md closure rules, on or before the target date.

**Rules (same as lessons)**

- Every definition, formula and number is exact, with its assumptions.
- Keep theory, experiment, company claim and forecast apart. Say which one each claim is.
- Speed claims state the cost model, the input access, the error, the best classical method, and whether it is proven, conjectured or experimental. Mention dequantization where it applies.
- Contested results say so, with the classical reply and its date.
- No invented user counts, testimonials or press. No claims about the future that we cannot source.
- A post that a later result makes wrong gets a dated correction note at the top. It is not silently edited.
- Time-sensitive posts are re-checked the day before publish. If the news changed, the date moves or the post is dropped.

## Schedule

**Proposed cadence: one post every two weeks, on Wednesday.**

Reason: each post needs source checks and an independent review. Two weeks gives time for both with a small team plus AI agents. A weekly pace would force us to skip checks. It is easy to go faster later and hard to recover from a missed promise.

**Start:** 2027-01-06. **The cadence and the topic list are proposals. They wait for owner approval.**

"Time-sensitive" means the post depends on a result that may change. Those get a re-check before publish.

| # | Target date | Title | Type | Built lessons (id) | Primary source type needed | Time-sensitive |
|---|---|---|---|---|---|---|
| 1 | 2027-01-06 | What "below threshold" means for error correction | Milestone explainer | `surface-code`, `threshold`, `logical-qubits` | Experiment paper (Google Quantum AI, arXiv 2408.13687, already cited in the first post); textbook on thresholds | Yes: check for newer results |
| 2 | 2027-01-20 | Myth: a quantum computer tries every answer at once | Myth vs fact | `quantum-parallelism`, `interference`, `speedup-needs-structure` | Textbook (Nielsen and Chuang); query-complexity paper | No |
| 3 | 2027-02-03 | What the NIST post-quantum standards change, and what they do not | Milestone explainer | `crypto-basics`, `shor` | NIST standards FIPS 203, 204, 205 (already cited in the first post); Shor's paper | Yes: check for NIST updates |
| 4 | 2027-02-17 | Grover search: why the speedup is only a square root | Myth vs fact | `grover`, `bbbv`, `amplitude-amplification` | Original papers (Grover; Bennett, Bernstein, Brassard, Vazirani); textbook | No |
| 5 | 2027-03-03 | "Quantum advantage": what a sampling claim shows and what it does not | What this result means | `advantage`, `rcs`, `xeb`, `proving-advantage` | One experiment paper and the classical-simulation reply to it, both read at the exact section | Yes: contested, dated |
| 6 | 2027-03-17 | Dequantization: when a classical method catches a quantum one | What this result means | `dequantization`, `recommendation`, `qpca` | Original dequantization paper (Tang) and the data-access model it assumes | No |
| 7 | 2027-03-31 | How many logical qubits? Reading the number | Milestone explainer | `logical-qubits`, `physical-vs-logical`, `code-distance` | Experiment papers for each claimed milestone, read at the exact table or figure | Yes |
| 8 | 2027-04-14 | How many qubits does it take to break RSA? Reading a resource estimate | Milestone explainer | `shor`, `circuit-cost`, `crypto-basics` | Resource-estimate papers (the latest and the one it improves on), with cost model and assumptions | Yes: estimates change |
| 9 | 2027-04-28 | Noisy chips and error mitigation: what it can and cannot do | What this result means | `nisq`, `error-mitigation`, `mitigation-limits` | Preskill's NISQ paper; mitigation papers that state the cost growth | No |
| 10 | 2027-05-12 | Quantum chemistry: what the FeMoco cost estimates say | What this result means | `femoco`, `electronic-structure`, `ground-state-prep` | Published resource-estimate papers for FeMoco, with the assumed gate budget | Yes |

Why these: each topic has built lessons that cover the idea in depth, and each can be written from primary sources we can check. No topic needs a claim we cannot source. If a source cannot be read free at the exact place, the topic is cut or reworded.

## Who writes and who approves

- **Writer:** the AI writer agent. Per AGENTS.md Roles, Claude builds and fixes by default. The owner can assign it differently.
- **Observer:** an independent reviewer that did not write the post (another agent, a fresh sub-agent or the owner). For P1 science claims, prefer an observer from a different model. It names itself in the review comment.
- **Owner:** approves the cadence, the topic list and each topic's date. Decides scope and order.
- No one signs off their own work.
- Branch, commit, review and merge rules are in AGENTS.md (one branch per issue, `Refs #N`, Review PASS on the exact SHA, `Closes #N` on merge).

## Links to other plans

- **#556 timeline.** A post about a dated event links its timeline entry once the timeline exists. A turning-point post can feed the timeline. Both share sources, so a source checked once is reused. Until #556 ships, posts link lessons only.
- **#558 SEO, AEO and GEO.** Posts follow that plan once it is approved. Each post opens with a short plain answer, has a question heading, an author and a date, and cites its sources. `BlogPosting` JSON-LD only with true fields (no fake author or counts). Posts go in the sitemap.

## Open points for the owner

1. Approve one post every two weeks, or choose another pace.
2. Approve, change or reorder the 10 topics.
3. The existing post `why-learn-quantum-now.md` lists the author as "Quantum Computing Era", which is another site's name. Decide the author name for posts (ties to the brand rename in #555).
