<!-- Source: next-site/app/projects/frogslayer/page.tsx · converted 2026-12-21 · revised 2027-01-01: text cut, visuals noted · restructured 2027-01-01: impact-first, claim headings, decisions (review tags) -->

> **Review key:** anything tagged **[to review]** is a suggested change from Claude: a heading reworded as a takeaway, a section moved or merged, or a new visual note. The original heading is kept after "was". Untagged text is yours, unchanged.

> **Editing visuals:** each "Visual text (as live)" block is the wording on the page. Keep the line shapes: **Title** on its own line · flow diagrams: "- Column 1: box | box" (a box's sub-lines after ": ", split with ";") and "- Headers: Sprint 1 (columns 1–2) | …" · numbers: "- **6** label" · decisions: "- [Tag] Title — line; line" · lists: "- Item — detail" · tables: "- Finding → Change". Adding or removing a line adds or removes that box/row.

# Kiosk Interface Design Guidelines

*Fall 2025 · 8 weeks · UX Designer & Researcher*

A cross-industry kiosk design reference for a consultancy’s client engagements

> **NDA:** This case study covers sponsor work protected by a non-disclosure agreement, specifically **the company name, the analyzed competitors, and the AI product specifics are excluded or generalized.**

## Frogslayer extended the partnership past our handoff [to review · was "Outcome"]

**Frogslayer extended the partnership** with the Purdue UXD Experience Studio to expand the guideline set past our initial handoff.

Fall 2025 · Purdue UXD Experience Studio → Handoff · Continued partnership

*[Image: impact strip: 19 test sessions · 3 rounds of moderated testing · 6 iterations between rounds (Figma: Impact-first › Frogslayer · Impact)]* **[to review: stat row moved up from Verifying]**

> **Visual text (as live):**
> - **19** test sessions
> - **3** rounds of moderated testing
> - **6** iterations between rounds


We handed off validated kiosk design guidelines for entertainment and hospitality, with a journey map of the findings and next steps.



## The final flow: four screens, three rounds of testing [to review · moved up from the end of Verifying]


*[Image: The final user flow prototype after three rounds of usability testing.]*

## Kiosks frustrate users because they have no shared design framework [to review · was "Sponsor Context" + "Problem Space", merged]

Frogslayer is a custom software firm building guest-facing products for food and entertainment brands.

Kiosks are increasingly common, yet their design consistently causes user frustration, because there is no standard design framework. We were asked to construct evidence-based kiosk design guidelines.

*[Image: kiosk pain points vs. no shared design framework (mobile and web have one, kiosks don't)]*

> **Visual text (as live):**
> **Kiosks lack a shared framework**
> - Mobile & web: Shared design frameworks; Known patterns users trust
> - Kiosks: No standard design framework; Same usability pain points recur
> - Between: vs


**My role:** As UX Designer & Researcher, I researched kiosk design, built the base user flow and testing prototype, and iterated across three testing rounds. I was also the primary contact with Frogslayer’s product team and co-led internal planning. **[to review: role kept as one line; the role icon image is cut]**

## A vague request became four focuses and two perspectives [to review · was "Researching" / "Clarifying Scope with the Sponsor"]

The request arrived vague: “design kiosk interface guidelines.” Auditing Frogslayer’s existing prototype with their product team, we settled on four focuses: internal ergonomics, hospitality & entertainment, loyalty programs, and external environmental factors. **[to review: focus icons image cut, focuses written into the sentence]**

We covered two perspectives: how businesses build kiosks, and how users experience them.

*[Image: producer side (2 questions) → consumer side (2 questions) research map]*

> **Visual text (as live):**
> **Two perspectives: how businesses build kiosks, and how users experience them**
> - Column 1 (Producer side): What makes up a kiosk interface? | How are companies designing kiosk interfaces today?
> - Column 2 (Consumer side): How do users currently interact with kiosks? | How do users actually behave on kiosks in context?


### What the research surfaced [to review · was "Establishing the Evidence Base" + "Gathering Firsthand User Insight", merged]

Each method gets one visual: its question, a thumbnail of the board, and its findings. **[to review: each question image + findings image + board image merged into one visual (Figma: Skim versions › Frogslayer)]**

*[Image: Secondary research: "What makes up a kiosk interface?" → usability challenges, design pitfalls, function over discoverability (with my secondary-research board)]*

> **Visual text (as live):**
> **What makes up a kiosk interface?**
> - Usability challenges — Slow tasks, noise, unclear affordances
> - Design pitfalls — Inconsistent targets, low contrast, inaccessible heights
> - Function over discoverability — Built for transactions, not exploration


*[Image: Competitive analysis: "How are companies designing kiosk interfaces today?" → purpose labelled at the top, elements clustered center-screen, edges left empty as the opportunity gap (with my competitive-analysis board)]*

> **Visual text (as live):**
> **How are companies designing kiosk interfaces today?**
> - Purpose labelled at the top of each screen
> - Elements clustered center-screen, named in one or two words
> - Opportunity gap: the edges are left empty


*[Image: Interviews & survey: "How do users currently interact with kiosks?" → confidence from familiarity, confusion from overwhelming options, loyalty programs rarely used (with my interview notes)]*

> **Visual text (as live):**
> **How do users currently interact with kiosks?**
> - Confidence from familiarity — Kiosks read as familiar touch-screen patterns
> - Confusion from overwhelming options — Too many or poorly labelled choices
> - Loyalty programs rarely used — Not worth it, annoying sign-up, forgotten


*[Image: Field observations: "How do users actually behave on kiosks in context?" → payment confusion, lag and wasted screen space, countdown sounds (with the journey map from my session)]*

> **Visual text (as live):**
> **How do users actually behave on kiosks in context?**
> - Payment confusion — Tap vs. swipe vs. insert, and which reader
> - Lag & wasted screen space — Disrupted flow, hid key information
> - Countdown sounds — Abrupt audio lowered confidence


We reviewed literature on interface elements, consumer psychology, loyalty programs, and physical constraints. We audited kiosk-industry sites, reviews, and imagery for shared conventions and gaps. Interviews gave firsthand stories; a survey with the same questions reached more users. We observed 4 participants at an indoor entertainment center buying a play card and reloading a balance, mapping each session as a journey map.

## The observed arcade flow became the test prototype [to review · was "Ideating"]

We each sketched arcade kiosk flows, then voted on which features to test.

*[Image: pain points from field observations → selected feature themes (onboarding assistance, clear affordances through consistent UI)]*

> **Visual text (as live):**
> **Field-observation pain points → feature themes to test**
> - Column 1 (Pain points): Payment interactions with text-only instructions | Auditory countdown cues threatening a restart
> - Column 2 (Feature themes): Onboarding assistance | Clear affordances through consistent UI


We reused the observed arcade flow as the base, so the wireframe became a testable prototype quickly.

*[Image: Wireframed user flow addressing the significant pain points from user observations.]*

**[to review: cut the sketch and whiteboard images to keep one visual here]**

## Key decisions [to review · new section pulling the decisions out of Verifying]

### Upsells won over tiers for hesitant users [to review]

Most Round 1 users skipped the member button, so membership became a pop-up used to A/B test two loyalty models. Upsells engaged hesitant users, but “might be a catch” mistrust surfaced, so I chose upsells and clarified prices and deals.

*[Image: decision: tier-based (upgrade for perks) vs. upsell-based (spend $20, play with $25, chosen) + why (Figma: Impact-first › Frogslayer · Loyalty decision)]*

> **Visual text (as live):**
> **Which loyalty model gets hesitant users to join?**
> - [Round 2 · A] Tier-based — Upgrade for perks
> - [Chosen] Upsell-based — Spend $20, play with $25


*[Image: Before and after of the loyalty pop-up — original tiers A/B with unclear pricing on the left, upsells-only version with clarified prices on the right.]*

The loyalty program changed most across rounds, to counter users’ suspicion that membership costs money.

### An unused reset button became sign-in [to review]

The reset button went unused in every session, so it was replaced with a sign-in button.

*[Image: Before and after of the interface — original screen with the unused reset button on the left, the same screen with a sign-in button in its place on the right.]*

## The prototype was a research instrument, changed between rounds [to review · was "Verifying" / "Validating and Retesting with User Insights"]

The prototype was a research instrument, changed between rounds to probe specific findings.

#### Round 1 (7 users)

Checked that the PMU felt like a busy arcade, and watched first interactions.

- **Card-Loading Page**: cognitive overload → simplified to match the rest of the flow
- **Loyalty Pop-up**: resistance to signup, confusion about an entry fee → pop-up comparing member tiers and deals
- **Ending Page**: orientation broke consistency → flipped from vertical to horizontal
- **Payment Buttons**: read as different elements → matched to the button system

*[Image: Before and after of the card-loading selection page — original crowded layout on the left, simplified version on the right.]*

*[Image: Before and after of the loyalty-program introduction — original in-flow prompt on the left, the new pop-up with tiers and deals on the right.]*

**[to review: the end-page and payment-button before/afters are cut; both fixes stay as bullets]**

#### Round 2 (7 users · A/B test)

Loyalty upsells and the reset button, covered in Key decisions above. **[to review: details moved to Key decisions]**

#### Round 3 (5 users · final validation)

Round 2’s iterations held, so findings went straight into the guidelines.

*[Image: 4 findings → guideline table: one-at-a-time instructions felt intuitive; "Join for Free" missed while skimming → key info at the top; memberships rejected as costly → cost transparency; colors guided the flow]*

> **Visual text (as live):**
> **Round 3 findings → guideline**
> - Header: FINDING → GUIDELINE
> - One-at-a-time instructions felt intuitive → Give one instruction at a time
> - “Join for Free” missed while skimming → Put key information at the top of membership prompts
> - Memberships rejected as costly → Show cost transparently on membership prompts
> - Colors guided users through the flow → Use contrast to guide the flow


*[Image: A set of kiosk design guidelines for hospitality and entertainment kiosks, formatted after NN/g's heuristics.]*

*[Image: A journey map of the project's final validated user flow, capturing emotion dips and reference insights.]*

## Takeaways

### Prototype as Research Instrument

Designing a prototype as a research tool, not a product, meant prioritizing verification over aesthetics.

### Environment as Design Material

Testing in a consistently busy campus building showed me that user feedback has to be read in the context of its environment.

Recently worked on integrating a **B2B2C product** into an existing market

---

## Recruiter read: weaknesses

**Skim test (30 seconds):** the outcome is clear and strong (the sponsor extended the partnership). After that, the page reads as a full research-methods walkthrough before any design shows up.

1. **The deliverable is barely shown.** The product of this project is the guideline set, but the page only shows it as one image in Outcome. A recruiter never reads two or three of the actual guidelines, so the best evidence of your thinking stays hidden.
2. **Research takes up the most space and is presented as a checklist.** Secondary research, competitive analysis, interviews with a survey, and field observations each get their own question, findings and board. Each one is sound, but together they read like "we did every method" rather than "these two findings shaped the guidelines."
3. **The strongest numbers are buried.** "19 sessions, 3 rounds, 6 iterations" and the A/B test of tier versus upsell loyalty models are the most hireable details here. They appear in the middle of Verifying, after about 1,200 words.
4. **Individual ownership is unclear.** Most sentences use "we." Only the image captions ("My portion…", "My contribution…") say what you did, and recruiters rarely read captions.
5. **The Round 1 to 3 findings are minor UI fixes** (end-page orientation, button style), while the loyalty finding is the real story. Giving every insight card equal weight dilutes it.
6. **The testing location needs one more line.** Testing at the Purdue Memorial Union as a stand-in for an arcade is justified, but the testers were likely students. A recruiter may question who the testers were compared with real arcade guests.

**Copy to fix:** "two stakeholder perspectives: the producer side and the consumer side: how businesses…" has two colons in one sentence.

**Give more weight to:** the loyalty-program thread (field observation, then Round 1 resistance, the Round 2 A/B test, and the Round 3 "Join for Free" guideline), plus two or three guidelines written out.
