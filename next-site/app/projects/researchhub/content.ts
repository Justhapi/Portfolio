/* Case study content — generated from case-studies-md revise/02-researchhub.md. Do not hand-edit; regenerate. */
import i0 from "./images/Home_Page.webp";
import i1 from "./images/Messages_Page.webp";
import i2 from "./images/Project_Page_5.webp";
import i3 from "./images/v2/rh-audit.webp";
import i4 from "./images/v2/rh-needs.webp";
import i5 from "./images/color_scheme.webp";
import i6 from "./images/Project_Dashboard_Progression.webp";

const data = {
 "slug": "researchhub",
 "title": "Expanding Upon a Research Platform Connecting Students with Faculty Research",
 "meta": "Spring 2026 · 6 weeks · Design Engineer",
 "sub": "A redesigned student–faculty research platform for a campus research community",
 "nda": null,
 "cover": "ResearchHub",
 "blocks": [
  {
   "t": "h2",
   "h": "Planned to ship fall 2026 for Purdue's students and faculty",
   "id": "planned-to-ship-fall-2026-for-purdue-s-s",
   "nav": "Outcome"
  },
  {
   "t": "img",
   "note": "Planned to ship fall 2026, so the redesign and expansion would go live for the fall semester’s cohort of Purdue students and faculty. Spring 2026 · Purdue Stack · design + build → fall ship 6-week redesign and expansion · 4 student interviews · 5 dashboard sections",
   "kind": "viz",
   "viz": {
    "kind": "impact",
    "status": "Spring 2026 · Purdue Stack · design + build",
    "outcome": "Planned to ship fall 2026 for the fall semester's cohort of Purdue students and faculty.",
    "stats": [
     [
      "6 wk",
      "redesign and expansion"
     ],
     [
      "4",
      "student interviews"
     ],
     [
      "5",
      "dashboard sections"
     ]
    ]
   }
  },
  {
   "t": "p",
   "h": "A 6-week redesign and expansion of ResearchHub, adding a design system and features requested by our client, Professor Reese, plus student needs from my own research."
  },
  {
   "t": "h3",
   "h": "Three views carry a routine research day"
  },
  {
   "t": "row",
   "items": [
    {
     "t": "img",
     "note": "Student home page — a quick log-in landing view for updating ongoing project progress.",
     "kind": "site",
     "src": [
      i0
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
      i1
     ],
     "alt": [
      "Messages page — the shared communication channel that replaces the scattered email, chat, and shared-doc workflow."
     ]
    },
    {
     "t": "img",
     "note": "Project page: the five-section dashboard (Notifications, Students, Documents, Task Log, Timeline)",
     "kind": "site",
     "src": [
      i2
     ],
     "alt": [
      "Project page: the five-section dashboard (Notifications, Students, Documents, Task Log, Timeline)"
     ]
    }
   ]
  },
  {
   "t": "h2",
   "h": "Research opportunities are scattered, and professors have no shared workspace",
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
   "viz": {
    "kind": "flow",
    "title": "From scattered sources to one shared view",
    "cols": [
     {
      "items": [
       "Cold emails",
       "Department postings",
       "Word-of-mouth"
      ]
     },
     {
      "items": [
       "One ResearchHub view both sides share"
      ]
     },
     {
      "items": [
       "Students discover and contribute",
       "Professors find and onboard students"
      ]
     }
    ]
   }
  },
  {
   "t": "p",
   "h": "<strong>My role:</strong> Sole UI designer, later Design Engineer, on a 6-person Purdue Stack team with 5 full-stack developers. I made all UX and UI decisions, contributed front-end React, and held weekly feasibility check-ins."
  },
  {
   "t": "h2",
   "h": "Students mainly needed communication with professors and file organization",
   "id": "students-mainly-needed-communication-wit",
   "nav": "Researching"
  },
  {
   "t": "img",
   "note": "Platform audit: \"What friction does each role hit walking the platform end-to-end?\" → redundancy & technical issues, hinted-at unfulfilled features, design system components needed (with my audit board)",
   "kind": "viz",
   "viz": {
    "kind": "finding",
    "q": "What friction does each role hit walking the platform end-to-end?",
    "board": "rh-audit",
    "blurred": false,
    "items": [
     [
      "Redundancy & technical issues",
      "Duplicate affordances; some edits not saved"
     ],
     [
      "Hinted-at, unfulfilled features",
      "Profiles, listings, communication in name only"
     ],
     [
      "Design system components needed",
      "Buttons, cards, navigation labels"
     ]
    ]
   },
   "img": i3
  },
  {
   "t": "p",
   "h": "The core features worked, but the UI was basic and obviously AI-generated. Issues clustered into three categories."
  },
  {
   "t": "img",
   "note": "Student needs: \"What do students need across their research experience?\" → Communication, Maintenance, Project information needs (with my affinity diagram)",
   "kind": "viz",
   "viz": {
    "kind": "finding",
    "q": "What do students need across their research experience?",
    "board": "rh-needs",
    "blurred": false,
    "items": [
     [
      "Communication",
      "Interaction style · meeting frequency & format · method"
     ],
     [
      "Maintenance",
      "Documentation tools · organization · progress tracking"
     ],
     [
      "Project information needs",
      "Background · topic · team · discovery · involvement"
     ]
    ]
   },
   "img": i4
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
   "id": "key-decisions",
   "nav": "Key decisions"
  },
  {
   "t": "h3",
   "h": "Professor requests were ranked by how often students would use them"
  },
  {
   "t": "p",
   "h": "With no in-depth professor meeting possible, I ranked his requests by how often students would use each."
  },
  {
   "t": "img",
   "note": "3 requested features ranked by student use frequency: project workspace (most), AI review tests (once per document), finalizing projects (end only)",
   "kind": "viz",
   "viz": {
    "kind": "ranked",
    "title": "Requested features by student use",
    "items": [
     {
      "label": "Individual project workspace",
      "meta": "Returned to most",
      "weight": 1.0
     },
     {
      "label": "AI review tests",
      "meta": "Once per document",
      "weight": 0.45
     },
     {
      "label": "Finalizing projects",
      "meta": "Only at the end",
      "weight": 0.15
     }
    ]
   }
  },
  {
   "t": "h3",
   "h": "Messaging builds on tools students already use, organized by project"
  },
  {
   "t": "p",
   "h": "Students named Microsoft, Outlook, and Gmail as tools they already use with professors, so their patterns became the base, organized by project instead of by person."
  },
  {
   "t": "img",
   "note": "decision: organized by person vs. familiar patterns organized by project (chosen)",
   "kind": "viz",
   "viz": {
    "kind": "decision",
    "q": "Which patterns should messaging build on?",
    "opts": [
     {
      "t": "Organized by person",
      "l": []
     },
     {
      "t": "Microsoft, Outlook, Gmail patterns, organized by project",
      "l": [
       "Tools students already use with professors"
      ],
      "tag": "Chosen",
      "on": true
     }
    ]
   }
  },
  {
   "t": "h3",
   "h": "A minimal design system, because shipping came first"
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
    i5
   ],
   "alt": [
    "ResearchHub color scheme anchored on Purdue University's identity — refined component palette applied across student and professor flows."
   ]
  },
  {
   "t": "h3",
   "h": "The project dashboard split into five sections so it doesn't overwhelm"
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
    i6
   ],
   "alt": [
    "Project dashboard modification progression — successive iterations of the ResearchHub project dashboard laid out side-by-side."
   ]
  },
  {
   "t": "p",
   "h": "<strong>Key features:</strong> five-section left navigation · each section serves both roles · AI comprehension quizzes in Documents"
  },
  {
   "t": "h2",
   "h": "Prototyped for developer handoff",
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
   "viz": {
    "kind": "flow",
    "title": "3 use-case flows",
    "cols": [
     {
      "items": [
       {
        "t": "Student logs in",
        "span": 2
       },
       "Professor logs in"
      ]
     },
     {
      "items": [
       "Updates task progression",
       "Messages professor",
       "Maintains and organizes project content"
      ]
     }
    ]
   }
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
  }
 ]
};
export default data;
