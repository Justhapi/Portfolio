/* PROTOTYPE content — generated from case-studies-md revise/02-researchhub.md. Do not hand-edit; regenerate. */
import i0 from "../img/rh-impact-cur.webp";
import i1 from "../img/rh-impact-red.webp";
import i2 from "@/app/projects/researchhub/images/Home_Page.webp";
import i3 from "@/app/projects/researchhub/images/Messages_Page.webp";
import i4 from "../img/rh-02l-cur.webp";
import i5 from "../img/rh-02l-red.webp";
import i6 from "../img/rh-before-cur.webp";
import i7 from "../img/rh-before-red.webp";
import i8 from "../img/rh-audit-cur.webp";
import i9 from "../img/rh-audit-red.webp";
import i10 from "../img/rh-needs-cur.webp";
import i11 from "../img/rh-needs-red.webp";
import i12 from "../img/rh-02i-cur.webp";
import i13 from "../img/rh-02i-red.webp";
import i14 from "../img/rh-pattern-cur.webp";
import i15 from "../img/rh-pattern-red.webp";
import i16 from "@/app/projects/researchhub/images/color_scheme.webp";
import i17 from "@/app/projects/researchhub/images/Project_Dashboard_Progression.webp";
import i18 from "../img/rh-usecases-cur.webp";
import i19 from "../img/rh-usecases-red.webp";

const data = {
 "slug": "researchhub",
 "title": "Expanding Upon a Research Platform Connecting Students with Faculty Research",
 "meta": "Spring 2026 · 6 weeks · Design Engineer",
 "sub": "A redesigned student–faculty research platform for a campus research community",
 "nda": null,
 "cover": "ResearchHub",
 "blocks": [
  {
   "t": "key",
   "h": "<strong>Review key:</strong> anything tagged <strong>[to review]</strong> is a suggested change from Claude: a heading reworded as a takeaway, a section moved or merged, or a new visual note. The original heading is kept after \"was\". Untagged text is yours, unchanged."
  },
  {
   "t": "h2",
   "h": "Planned to ship fall 2026 for Purdue's students and faculty",
   "rv": "was \"Outcome\"",
   "id": "planned-to-ship-fall-2026-for-purdue-s-s",
   "nav": "Outcome"
  },
  {
   "t": "p",
   "h": "<strong>Planned to ship fall 2026</strong>, so the redesign and expansion would go live for the fall semester’s cohort of Purdue students and faculty."
  },
  {
   "t": "p",
   "h": "Spring 2026 · Purdue Stack · design + build → fall ship"
  },
  {
   "t": "img",
   "note": "impact strip: 6-week redesign and expansion · 4 student interviews · 5 dashboard sections (Figma: Impact-first › ResearchHub · Impact)",
   "kind": "viz",
   "cur": i0,
   "red": i1,
   "rv": "new stat row"
  },
  {
   "t": "p",
   "h": "A 6-week redesign and expansion of ResearchHub, adding a design system and features requested by our client, Professor Reese, plus student needs from my own research."
  },
  {
   "t": "h2",
   "h": "Three views carry a routine research day",
   "rv": "moved up from \"Prototyping for Developer Handoff\"",
   "id": "three-views-carry-a-routine-research-day",
   "nav": "Three views carry a routine "
  },
  {
   "t": "img",
   "note": "Student home page — a quick log-in landing view for updating ongoing project progress.",
   "kind": "site",
   "src": [
    i2
   ],
   "alt": [
    "Student home page — a quick log-in landing view for updating ongoing project progress."
   ]
  },
  {
   "t": "img",
   "note": "Messages page — the shared communication channel that replaces the scattered email, chat, and shared-doc workflow.",
   "kind": "site",
   "src": [
    i3
   ],
   "alt": [
    "Messages page — the shared communication channel that replaces the scattered email, chat, and shared-doc workflow."
   ]
  },
  {
   "t": "img",
   "note": "left-nav diagram of the 5 sections (Notifications, Students, Documents, Task Log, Timeline), each serving professors and students",
   "kind": "viz",
   "cur": i4,
   "red": i5
  },
  {
   "t": "note",
   "h": "final screens shown first; each view's description stays in Designing below"
  },
  {
   "t": "h2",
   "h": "Research opportunities are scattered, and professors have no shared workspace",
   "rv": "was \"Overview\" + \"The Problem\", merged",
   "id": "research-opportunities-are-scattered-and",
   "nav": "Overview"
  },
  {
   "t": "p",
   "h": "ResearchHub is an AI-assisted platform where Purdue students discover research projects and professors find and onboard students. Prior work delivered functionality only, with no design system and few needed features."
  },
  {
   "t": "p",
   "h": "Opportunities are scattered across department pages, faculty sites, and word-of-mouth. Professors have no shared workspace, so responsibilities and blocked tasks go unseen and progress stalls."
  },
  {
   "t": "img",
   "note": "before: cold emails + department postings + word-of-mouth → after: one ResearchHub view both sides share",
   "kind": "viz",
   "cur": i6,
   "red": i7
  },
  {
   "t": "p",
   "rv": "role kept as one line; team diagram and scattered-sources icons cut",
   "h": "<strong>My role:</strong> Sole UI designer, later Design Engineer, on a 6-person Purdue Stack team with 5 full-stack developers. I made all UX and UI decisions, contributed front-end React, and held weekly feasibility check-ins."
  },
  {
   "t": "h2",
   "h": "Students mainly needed communication with professors and file organization",
   "rv": "was \"Researching\" / \"Auditing the Platform and Its Two User Groups\"",
   "id": "students-mainly-needed-communication-wit",
   "nav": "Researching"
  },
  {
   "t": "img",
   "note": "Platform audit: \"What friction does each role hit walking the platform end-to-end?\" → redundancy & technical issues, hinted-at unfulfilled features, design system components needed (with my audit board)",
   "kind": "viz",
   "cur": i8,
   "red": i9,
   "rv": "question + board + categories merged into one visual (Figma: Skim versions › ResearchHub)"
  },
  {
   "t": "p",
   "h": "The core features worked, but the UI was basic and obviously AI-generated. Issues clustered into three categories."
  },
  {
   "t": "img",
   "note": "Student needs: \"What do students need across their research experience?\" → Communication, Maintenance, Project information needs (with my affinity diagram)",
   "kind": "viz",
   "cur": i10,
   "red": i11,
   "rv": "merged as above"
  },
  {
   "t": "p",
   "h": "I interviewed 4 students on discovering, applying, meetings, deliverables, and progress views. Affinity diagramming found three themes."
  },
  {
   "t": "p",
   "h": "Main student needs: communication with professors and file organization."
  },
  {
   "t": "h2",
   "h": "Key decisions",
   "rv": "new section pulling decisions out of Researching and Designing",
   "id": "key-decisions",
   "nav": "Key decisions"
  },
  {
   "t": "h3",
   "h": "Professor requests were ranked by how often students would use them",
   "rv": "was \"The Core Features Professor Reese Requested\""
  },
  {
   "t": "p",
   "h": "With no in-depth professor meeting possible, I ranked his requests by how often students would use each."
  },
  {
   "t": "img",
   "note": "3 requested features ranked by student use frequency: project workspace (most), AI review tests (once per document), finalizing projects (end only)",
   "kind": "viz",
   "cur": i12,
   "red": i13
  },
  {
   "t": "h3",
   "h": "Messaging builds on tools students already use, organized by project",
   "rv": "was \"Referencing UI Patterns from Familiar Platforms\""
  },
  {
   "t": "p",
   "h": "Students named Microsoft, Outlook, and Gmail as tools they already use with professors, so their patterns became the base, organized by project instead of by person."
  },
  {
   "t": "img",
   "note": "decision: organized by person vs. familiar patterns organized by project (chosen) (Figma: Impact-first › ResearchHub · Pattern base)",
   "kind": "viz",
   "cur": i14,
   "red": i15,
   "rv": "the \"organized by person\" card's description line was written by Claude; replace or delete it"
  },
  {
   "t": "h3",
   "h": "A minimal design system, because shipping came first",
   "rv": "was \"Refining UI Around Purdue Identity\""
  },
  {
   "t": "p",
   "h": "I sketched screens and checked each with teammates for feasibility."
  },
  {
   "t": "p",
   "h": "With shipping the priority, I kept the design system minimal and refined the existing UI with Purdue color and type."
  },
  {
   "t": "img",
   "note": "ResearchHub color scheme anchored on Purdue University's identity — refined component palette applied across student and professor flows.",
   "kind": "site",
   "src": [
    i16
   ],
   "alt": [
    "ResearchHub color scheme anchored on Purdue University's identity — refined component palette applied across student and professor flows."
   ]
  },
  {
   "t": "note",
   "h": "the sketches image is cut"
  },
  {
   "t": "h3",
   "h": "The project dashboard split into five sections so it doesn't overwhelm",
   "rv": "was \"Project Content Maintenance\""
  },
  {
   "t": "p",
   "h": "Professor Reese’s requested dashboard, split into five sections so it doesn’t overwhelm."
  },
  {
   "t": "img",
   "note": "Project dashboard modification progression — successive iterations of the ResearchHub project dashboard laid out side-by-side.",
   "kind": "site",
   "src": [
    i17
   ],
   "alt": [
    "Project dashboard modification progression — successive iterations of the ResearchHub project dashboard laid out side-by-side."
   ],
   "rv": "replaces the five separate Project page version images"
  },
  {
   "t": "p",
   "h": "<strong>Key features:</strong> five-section left navigation · each section serves both roles · AI comprehension quizzes in Documents"
  },
  {
   "t": "h2",
   "h": "Prototyped for developer handoff",
   "rv": "was \"Designing\" / \"Prototyping for Developer Handoff\"",
   "id": "prototyped-for-developer-handoff",
   "nav": "Designing"
  },
  {
   "t": "p",
   "h": "I wireframed in Figma while checking feasibility with teammates, using Figma Make to keep pages shared by both flows consistent."
  },
  {
   "t": "img",
   "note": "3 use-case flows: student updating tasks, student–professor messaging, professor maintaining projects",
   "kind": "viz",
   "cur": i18,
   "red": i19
  },
  {
   "t": "h4",
   "h": "General Dashboard"
  },
  {
   "t": "p",
   "h": "Centralizes a routine day: updating tasks, messaging, or checking student progress."
  },
  {
   "t": "p",
   "h": "<strong>Key features:</strong> mini project dashboard · one-click access to project dashboards and messages"
  },
  {
   "t": "h4",
   "h": "Communication"
  },
  {
   "t": "p",
   "h": "Organizes professor, assistant, and student messages in a familiar structure."
  },
  {
   "t": "p",
   "h": "<strong>Key features:</strong> standard file attachments · simplified Kanban / pin board for progress and external links (no extra integrations) · two-level navigation from projects to individuals, like Teams"
  },
  {
   "t": "h2",
   "h": "I coded the front end to ship on time",
   "rv": "was \"Implementing\" / \"Stepping In to Ship the Platform on Time\"",
   "id": "i-coded-the-front-end-to-ship-on-time",
   "nav": "Implementing"
  },
  {
   "t": "p",
   "h": "Once wireframes were final, I coded front-end React, taking the tedious parts so teammates could focus on complex areas, and extended my designs to every browser size."
  },
  {
   "t": "h2",
   "h": "Takeaways",
   "id": "takeaways",
   "nav": "Takeaways"
  },
  {
   "t": "h3",
   "h": "Design With the Cost of Building in Mind"
  },
  {
   "t": "p",
   "h": "Building my own designs (“who designed all of these details?”) taught me to ideate as a development partner, accounting for build cost so a handoff gets fully used."
  },
  {
   "t": "h3",
   "h": "Adapting to Uneven User-Group Access"
  },
  {
   "t": "p",
   "h": "With one professor and a whole campus of students, I ranked the professor’s requests by how often students would use them, so the highest-impact features shipped first."
  },
  {
   "t": "p",
   "h": "Began after constructing <strong>Kiosk Design Guidelines</strong>"
  }
 ]
};
export default data;
