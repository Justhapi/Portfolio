<!-- Source: next-site/app/projects/researchhub/page.tsx · converted 2026-12-21 · revised 2027-01-01: text cut, visuals noted -->

# Expanding Upon a Research Platform Connecting Students with Faculty Research

*Spring 2026 · 6 weeks · Design Engineer*

A redesigned student–faculty research platform for a campus research community

## Outcome

**Planned to ship fall 2026**, so the redesign and expansion would go live for the fall semester’s cohort of Purdue students and faculty.

Spring 2026 · Purdue Stack · design + build → fall ship

A 6-week redesign and expansion of ResearchHub, adding a design system and features requested by our client, Professor Reese, plus student needs from my own research.

## Overview

ResearchHub is an AI-assisted platform where Purdue students discover research projects and professors find and onboard students. Prior work delivered functionality only, with no design system and few needed features.

*[Image: before: cold emails + department postings + word-of-mouth → after: one ResearchHub view both sides share]*

### The Problem

Opportunities are scattered across department pages, faculty sites, and word-of-mouth. Professors have no shared workspace, so responsibilities and blocked tasks go unseen and progress stalls.

*[Image: icons of scattered sources (department pages, faculty sites, listings, word-of-mouth) + stalled professor workspace]*

### My Role

Sole UI designer, later Design Engineer, on a 6-person Purdue Stack team with 5 full-stack developers. I made all UX and UI decisions, contributed front-end React, and held weekly feasibility check-ins.

*[Image: team diagram: me (design + front-end) with 5 full-stack developers]*

## Researching

### Auditing the Platform and Its Two User Groups

*[Image: 1.5-week sprint: audit student + professor flows, 4 student interviews]*

### The Platform Audit

*[Image: "What friction does each role hit walking the platform end-to-end?"]*

The core features worked, but the UI was basic and obviously AI-generated. Issues clustered into three categories.

*[Image: Platform audit board — walking through student and professor flows end-to-end, logging redundancies, broken trust moments, and opportunity gaps.]*

*[Image: icons of 3 categories: redundancy & technical issues, hinted-at unfulfilled features, design system components needed]*

### Understanding User Needs

*[Image: "What do students need across their research experience?"]*

I interviewed 4 students on discovering, applying, meetings, deliverables, and progress views. Affinity diagramming found three themes.

*[Image: icons of 3 themes with sub-points: Communication, Maintenance, Project information needs]*

*[Image: Cross-interview affinity diagram clustering 4 student interviews into Communication, Maintenance, and Project Information Needs.]*

Main student needs: communication with professors and file organization.

### The Core Features Professor Reese Requested

With no in-depth professor meeting possible, I ranked his requests by how often students would use each.

*[Image: 3 requested features ranked by student use frequency: project workspace (most), AI review tests (once per document), finalizing projects (end only)]*

## Designing

### From Existing Base to Handoff-Ready Prototypes

*[Image: 3 stages: familiar platform patterns → Purdue identity → wireframes for handoff]*

### Referencing UI Patterns from Familiar Platforms

Students named Microsoft, Outlook, and Gmail as tools they already use with professors, so their patterns became the base, organized by project instead of by person.

*[Image: Screenshots of Microsoft Suite, Outlook, and Gmail — the familiar communication platforms students referenced as tools they already used with professors.]*

### Refining UI Around Purdue Identity

I sketched screens and checked each with teammates for feasibility.

*[Image: Hand-drawn ResearchHub feature and screen sketches on paper, spanning multiple pages of the student and professor flows.]*

With shipping the priority, I kept the design system minimal and refined the existing UI with Purdue color and type.

*[Image: ResearchHub color scheme anchored on Purdue University's identity — refined component palette applied across student and professor flows.]*

### Prototyping for Developer Handoff

I wireframed in Figma while checking feasibility with teammates, using Figma Make to keep pages shared by both flows consistent.

*[Image: Project dashboard modification progression — successive iterations of the ResearchHub project dashboard laid out side-by-side.]*

*[Image: 3 use-case flows: student updating tasks, student–professor messaging, professor maintaining projects]*

#### General Dashboard

Centralizes a routine day: updating tasks, messaging, or checking student progress.

*[Image: Student home page — a quick log-in landing view for updating ongoing project progress.]*

**Key features:** mini project dashboard · one-click access to project dashboards and messages

#### Communication

Organizes professor, assistant, and student messages in a familiar structure.

*[Image: Messages page — the shared communication channel that replaces the scattered email, chat, and shared-doc workflow.]*

**Key features:** standard file attachments · simplified Kanban / pin board for progress and external links (no extra integrations) · two-level navigation from projects to individuals, like Teams

#### Project Content Maintenance

Professor Reese’s requested dashboard, split into five sections so it doesn’t overwhelm.

- alt: Project page — version 1.

- alt: Project page — version 2.

- alt: Project page — version 3.

- alt: Project page — version 4.

- alt: Project page — version 5.

*[Image: left-nav diagram of the 5 sections (Notifications, Students, Documents, Task Log, Timeline), each serving professors and students]*

**Key features:** five-section left navigation · each section serves both roles · AI comprehension quizzes in Documents

## Implementing

### Stepping In to Ship the Platform on Time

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
