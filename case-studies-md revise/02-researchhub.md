<!-- Mirrors the live /projects/researchhub page. Edit here, then ask Claude to rebuild. -->

> **Editing visuals:** each "Visual text (as live)" block is the wording on the page. Keep the line shapes: **Title** on its own line · flow diagrams: "- Column 1: box | box" (a box's sub-lines after ": ", split with ";") and "- Headers: Sprint 1 (columns 1–2) | …" · numbers: "- **6** label" · decisions: "- [Tag] Title — line; line" · lists: "- Item — detail" · tables: "- Finding → Change". Adding or removing a line adds or removes that box/row. Images: "*[Image: …]*"; "> **Label:**" sits above an image, "> **Caption:**" below.

# Expanding Upon a Research Platform Connecting Students with Faculty Research

*Spring 2026 · 6 weeks · Design Engineer*

A redesigned student–faculty research platform for a campus research community

## Planned to ship fall 2026 for Purdue's students and faculty [nav: Outcome]

*[Image: impact strip]*

> **Visual text (as live):**
> - **5** Sponsor Feature Requests
> - **4** Student Interviews
> - **5** Dashboard Sections

We delivered a 6-week redesign and expansion of ResearchHub to our client, Professor Reese, adding a design system and the features he requested, plus student needs from my own research. **[to review: Claude rewrite]**

### Three views carry a routine research day

- *[Image: Student home page — a quick log-in landing view for updating ongoing project progress.]*
- *[Image: Messages page — the shared communication channel that replaces the scattered email, chat, and shared-doc workflow.]*
- *[Image: Project_Page_5.webp · Project page: the five-section dashboard (Notifications, Students, Documents, Task Log, Timeline)]*

## Research opportunities are scattered, and professors have no shared workspace [nav: Overview]

ResearchHub is an AI-assisted platform where Purdue students discover research projects and professors find and onboard students. Prior work delivered functionality only, with no design system and few needed features.

Opportunities are scattered across department pages, faculty sites, and word-of-mouth. Professors have no shared workspace, so responsibilities and blocked tasks go unseen and progress stalls.

*[Image: before: cold emails + department postings + word-of-mouth → after: one ResearchHub view both sides share]*

> **Visual text (as live):**
> **From scattered sources to one shared view**
> - Column 1: Cold emails | Department postings | Word-of-mouth
> - Column 2: One ResearchHub view both sides share
> - Column 3: Students discover and contribute | Professors find and onboard students

**My role:** Sole UI designer, later Design Engineer, on a 6-person Purdue Stack team with 5 full-stack developers. I made all UX and UI decisions, contributed front-end React, and held weekly feasibility check-ins.

## Students mainly needed communication with professors and file organization [nav: Researching]

*[Image: Platform audit: "What friction does each role hit walking the platform end-to-end?" → redundancy & technical issues, hinted-at unfulfilled features, design system components needed (with my audit board)]*

> **Visual text (as live):**
> **What friction does each role hit walking the platform end-to-end?**
> - Redundancy & technical issues — Duplicate affordances; some edits not saved
> - Hinted-at, unfulfilled features — Profiles, listings, communication in name only
> - Design system components needed — Buttons, cards, navigation labels

The core features worked, but the UI was basic and obviously AI-generated. Issues clustered into three categories.

*[Image: Student needs: "What do students need across their research experience?" → Communication, Maintenance, Project information needs (with my affinity diagram)]*

> **Visual text (as live):**
> **What do students need across their research experience?**
> - Communication — Interaction style · meeting frequency & format · method
> - Maintenance — Documentation tools · organization · progress tracking
> - Project information needs — Background · topic · team · discovery · involvement

I interviewed 4 students on discovering, applying, meetings, deliverables, and progress views. Affinity diagramming found three themes.

Main student needs: communication with professors and file organization.

## Key decisions

### Professor requests were ranked by how often students would use them

With no in-depth professor meeting possible, I ranked his requests by how often students would use each.

*[Image: 3 requested features ranked by student use frequency: project workspace (most), AI review tests (once per document), finalizing projects (end only)]*

> **Visual text (as live):**
> **Requested features by student use**
> - #1 Individual project workspace: Returned to most
> - #2 AI review tests: Once per document
> - #3 Finalizing projects: Only at the end

### Messaging builds on tools students already use, organized by project

Students named Microsoft, Outlook, and Gmail as tools they already use with professors, so their patterns became the base, organized by project instead of by person.

*[Image: decision: organized by person vs. familiar patterns organized by project (chosen)]*

> **Visual text (as live):**
> **Which patterns should messaging build on?**
> - Organized by person
> - [Chosen] Microsoft, Outlook, Gmail patterns, organized by project — Tools students already use with professors

### A minimal design system, because shipping came first

I sketched screens and checked each with teammates for feasibility.

With shipping the priority, I kept the design system minimal and refined the existing UI with Purdue color and type.

*[Image: ResearchHub color scheme anchored on Purdue University's identity — refined component palette applied across student and professor flows.]*

### The project dashboard split into five sections so it doesn't overwhelm

Professor Reese’s requested dashboard, split into five sections so it doesn’t overwhelm.

*[Image: Project dashboard modification progression — successive iterations of the ResearchHub project dashboard laid out side-by-side.]*

**Key features:** five-section left navigation · each section serves both roles · AI comprehension quizzes in Documents

## Prototyped for developer handoff [nav: Designing]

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

## I coded the front end to ship on time [nav: Implementing]

Once wireframes were final, I coded front-end React, taking the tedious parts so teammates could focus on complex areas, and extended my designs to every browser size.

## Takeaways

### Design With the Cost of Building in Mind

Building my own designs (“who designed all of these details?”) taught me to ideate as a development partner, accounting for build cost so a handoff gets fully used.

### Adapting to Uneven User-Group Access

With one professor and a whole campus of students, I ranked the professor’s requests by how often students would use them, so the highest-impact features shipped first.

Began after constructing **Kiosk Design Guidelines**
