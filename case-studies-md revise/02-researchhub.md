<!-- Source: next-site/app/projects/researchhub/page.tsx · converted 2026-12-21 · revised 2027-01-01: text cut, visuals noted · restructured 2027-01-01: impact-first, claim headings, decisions (review tags) -->

> **Review key:** anything tagged **[to review]** is a suggested change from Claude: a heading reworded as a takeaway, a section moved or merged, or a new visual note. The original heading is kept after "was". Untagged text is yours, unchanged.

> **Editing visuals:** each "Visual text (as live)" block is the wording on the page. Keep the line shapes: **Title** on its own line · flow diagrams: "- Column 1: box | box" (a box's sub-lines after ": ", split with ";") and "- Headers: Sprint 1 (columns 1–2) | …" · numbers: "- **6** label" · decisions: "- [Tag] Title — line; line" · lists: "- Item — detail" · tables: "- Finding → Change". Adding or removing a line adds or removes that box/row.

# Expanding Upon a Research Platform Connecting Students with Faculty Research

*Spring 2026 · 6 weeks · Design Engineer*

A redesigned student–faculty research platform for a campus research community

## Planned to ship fall 2026 for Purdue's students and faculty [to review · was "Outcome"]

**Planned to ship fall 2026**, so the redesign and expansion would go live for the fall semester’s cohort of Purdue students and faculty.

Spring 2026 · Purdue Stack · design + build → fall ship

*[Image: impact strip: 6-week redesign and expansion · 4 student interviews · 5 dashboard sections (Figma: Impact-first › ResearchHub · Impact)]* **[to review: new stat row]**

> **Visual text (as live):**
> - **6 wk** redesign and expansion
> - **4** student interviews
> - **5** dashboard sections


A 6-week redesign and expansion of ResearchHub, adding a design system and features requested by our client, Professor Reese, plus student needs from my own research.

## Three views carry a routine research day [to review · moved up from "Prototyping for Developer Handoff"]

*[Image: Student home page — a quick log-in landing view for updating ongoing project progress.]*

*[Image: Messages page — the shared communication channel that replaces the scattered email, chat, and shared-doc workflow.]*

*[Image: Project page — the five-section dashboard (Notifications, Students, Documents, Task Log, Timeline)]*

**[to review: final screens shown first; each view's description stays in Designing below]**

## Research opportunities are scattered, and professors have no shared workspace [to review · was "Overview" + "The Problem", merged]

ResearchHub is an AI-assisted platform where Purdue students discover research projects and professors find and onboard students. Prior work delivered functionality only, with no design system and few needed features.

Opportunities are scattered across department pages, faculty sites, and word-of-mouth. Professors have no shared workspace, so responsibilities and blocked tasks go unseen and progress stalls.

*[Image: before: cold emails + department postings + word-of-mouth → after: one ResearchHub view both sides share]*

> **Visual text (as live):**
> **From scattered sources to one shared view**
> - Column 1: Cold emails | Department postings | Word-of-mouth
> - Column 2: One ResearchHub view both sides share
> - Column 3: Students discover and contribute | Professors find and onboard students


**My role:** Sole UI designer, later Design Engineer, on a 6-person Purdue Stack team with 5 full-stack developers. I made all UX and UI decisions, contributed front-end React, and held weekly feasibility check-ins. **[to review: role kept as one line; team diagram and scattered-sources icons cut]**

## Students mainly needed communication with professors and file organization [to review · was "Researching" / "Auditing the Platform and Its Two User Groups"]

*[Image: Platform audit: "What friction does each role hit walking the platform end-to-end?" → redundancy & technical issues, hinted-at unfulfilled features, design system components needed (with my audit board)]* **[to review: question + board + categories merged into one visual (Figma: Skim versions › ResearchHub)]**

> **Visual text (as live):**
> **What friction does each role hit walking the platform end-to-end?**
> - Redundancy & technical issues — Duplicate affordances; some edits not saved
> - Hinted-at, unfulfilled features — Profiles, listings, communication in name only
> - Design system components needed — Buttons, cards, navigation labels


The core features worked, but the UI was basic and obviously AI-generated. Issues clustered into three categories.

*[Image: Student needs: "What do students need across their research experience?" → Communication, Maintenance, Project information needs (with my affinity diagram)]* **[to review: merged as above]**

> **Visual text (as live):**
> **What do students need across their research experience?**
> - Communication — Interaction style · meeting frequency & format · method
> - Maintenance — Documentation tools · organization · progress tracking
> - Project information needs — Background · topic · team · discovery · involvement


I interviewed 4 students on discovering, applying, meetings, deliverables, and progress views. Affinity diagramming found three themes.

Main student needs: communication with professors and file organization.

## Key decisions [to review · new section pulling decisions out of Researching and Designing]

### Professor requests were ranked by how often students would use them [to review · was "The Core Features Professor Reese Requested"]

With no in-depth professor meeting possible, I ranked his requests by how often students would use each.

*[Image: 3 requested features ranked by student use frequency: project workspace (most), AI review tests (once per document), finalizing projects (end only)]*

> **Visual text (as live):**
> **Requested features by student use**
> - #1 Individual project workspace: Returned to most
> - #2 AI review tests: Once per document
> - #3 Finalizing projects: Only at the end


### Messaging builds on tools students already use, organized by project [to review · was "Referencing UI Patterns from Familiar Platforms"]

Students named Microsoft, Outlook, and Gmail as tools they already use with professors, so their patterns became the base, organized by project instead of by person.

*[Image: decision: organized by person vs. familiar patterns organized by project (chosen) (Figma: Impact-first › ResearchHub · Pattern base)]* **[to review: the "organized by person" card's description line was written by Claude; replace or delete it]**

> **Visual text (as live):**
> **Which patterns should messaging build on?**
> - Organized by person
> - [Chosen] Microsoft, Outlook, Gmail patterns, organized by project — Tools students already use with professors


### A minimal design system, because shipping came first [to review · was "Refining UI Around Purdue Identity"]

I sketched screens and checked each with teammates for feasibility.

With shipping the priority, I kept the design system minimal and refined the existing UI with Purdue color and type.

*[Image: ResearchHub color scheme anchored on Purdue University's identity — refined component palette applied across student and professor flows.]*

**[to review: the sketches image is cut]**

### The project dashboard split into five sections so it doesn't overwhelm [to review · was "Project Content Maintenance"]

Professor Reese’s requested dashboard, split into five sections so it doesn’t overwhelm.

*[Image: Project dashboard modification progression — successive iterations of the ResearchHub project dashboard laid out side-by-side.]* **[to review: replaces the five separate Project page version images]**

**Key features:** five-section left navigation · each section serves both roles · AI comprehension quizzes in Documents

## Prototyped for developer handoff [to review · was "Designing" / "Prototyping for Developer Handoff"]

I wireframed in Figma while checking feasibility with teammates, using Figma Make to keep pages shared by both flows consistent.

*[Image: 3 use-case flows: student updating tasks, student–professor messaging, professor maintaining projects]*

> **Visual text (as live):**
> **3 use-case flows**
> - Column 1: Student logs in | Professor logs in
> - Column 2: Updates task progression | Messages professor | Maintains and organizes project content


#### General Dashboard

Centralizes a routine day: updating tasks, messaging, or checking student progress.

**Key features:** mini project dashboard · one-click access to project dashboards and messages

#### Communication

Organizes professor, assistant, and student messages in a familiar structure.

**Key features:** standard file attachments · simplified Kanban / pin board for progress and external links (no extra integrations) · two-level navigation from projects to individuals, like Teams

## I coded the front end to ship on time [to review · was "Implementing" / "Stepping In to Ship the Platform on Time"]

Once wireframes were final, I coded front-end React, taking the tedious parts so teammates could focus on complex areas, and extended my designs to every browser size.

## Takeaways

### Design With the Cost of Building in Mind

Building my own designs (“who designed all of these details?”) taught me to ideate as a development partner, accounting for build cost so a handoff gets fully used.

### Adapting to Uneven User-Group Access

With one professor and a whole campus of students, I ranked the professor’s requests by how often students would use them, so the highest-impact features shipped first.

Began after constructing **Kiosk Design Guidelines**

---

## Recruiter read: weaknesses

**Skim test (30 seconds):** being both designer and front-end developer on a real client platform is a strong hook. The outcome line works against it.

1. **The outcome is out of date.** "Planned to ship fall 2026" reads as unshipped now that fall 2026 has passed. If it shipped, say so. If not, a recruiter will assume it didn't.
2. **The page contradicts itself on the design system.** The Outcome says the project addressed the platform's "lack of a design system." Designing then says you "deliberately kept the design system work minimal." A careful reader will notice.
3. **No usability testing is shown.** Validation is "outside feedback" and teammate feasibility checks. Three final screens are presented with lists of features, but nothing says users tried them.
4. **Screens are explained as feature lists, not decisions.** "Key features:" lists say what is there, but the reasoning (for example, why a two-level nav like Teams, or why five sections) is mostly missing from those blocks.
5. **Some lines are risky in tone.** Calling the earlier UI "obviously AI-generated" can read as knocking teammates' or a prior team's work. The "Jeez, who is the designer…" quote is memorable, but some reviewers will read it as unprofessional.
6. **The professor side is thin, and the page admits it.** The Takeaway on uneven access is thoughtful, but it means half the user base rests on one client's requests.

**Copy to fix:** "Main student needs → Communication with professors File organization" needs a separator between the two needs.

**Give more weight to:** the designer and engineer angle. Turn the Implementing section and the "cost of building" takeaway into the main story, with one concrete example of a design you changed because you were the one building it.
