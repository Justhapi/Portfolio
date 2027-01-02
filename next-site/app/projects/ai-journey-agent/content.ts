/* Case study content — generated from case-studies-md revise/03-ai-journey-agent.md. Do not hand-edit; regenerate. */
import i0 from "./images/Final_Agent.webp";
import i1 from "./images/v2/ai-audit.webp";
import i2 from "./images/v2/ai-direct.webp";
import i3 from "./images/v2/ai-inter.webp";
import i4 from "./images/v2/ai-themes.webp";
import i5 from "./images/Whiteboard_Concept.webp";
import i6 from "./images/Concept_A_Sketch.webp";
import i7 from "./images/Concept_A_Wireframe.webp";
import i8 from "./images/Concept_A_Design_System.webp";

const data = {
 "slug": "ai-journey-agent",
 "title": "Conceptualizing an AI Maintenance Agent for Customer Journey Maps",
 "meta": "Spring 2026 · 8 weeks · UX Designer & Researcher",
 "sub": "An agentic AI concept for keeping customer journey maps accurate over time",
 "nda": "This case study covers sponsor work protected by a non-disclosure agreement, specifically the <strong>sponsor company’s identity, product name, and prototype features are anonymized or generalized.</strong>",
 "cover": "Ai_Agent",
 "blocks": [
  {
   "t": "h2",
   "h": "The concept went into beta a month after handoff",
   "id": "the-concept-went-into-beta-a-month-after",
   "nav": "Outcome"
  },
  {
   "t": "img",
   "note": "After the concept was handed off, the sponsor's product team then moved the AI maintenance agent concept into beta a month after. Spring 2026 · Sponsor platform → Concept Prototype · Beta Development 6 user interviews · 8 themes the agent had to address · 6 concepts → 1 agentic system",
   "kind": "viz",
   "viz": {
    "kind": "impact",
    "status": "Spring 2026 · Concept prototype → Beta development",
    "outcome": "The sponsor's product team moved the AI maintenance agent concept into beta a month after handoff.",
    "stats": [
     [
      "6",
      "platform user interviews"
     ],
     [
      "8",
      "user needs accounted for"
     ],
     [
      "6 → 1",
      "concepts to one agentic system"
     ]
    ]
   }
  },
  {
   "t": "p",
   "h": "We delivered a high-fidelity prototype and design-principle documentation to the sponsor’s leadership for an AI agent that keeps their journey maps accurate and trustworthy."
  },
  {
   "t": "img",
   "note": "Final design: agent suggestions beside the journey map, blurred for NDA",
   "kind": "site",
   "src": [
    i0
   ],
   "alt": [
    "Final design: agent suggestions beside the journey map, blurred for NDA"
   ],
   "cap": "Hues removed to help anonymize the company."
  },
  {
   "t": "h3",
   "h": "From wireframe to prototype"
  },
  {
   "t": "row",
   "items": [
    {
     "t": "img",
     "note": "Prototype demo video: reactive",
     "kind": "video",
     "video": {
      "src": "/img/proto/reactive.mp4",
      "poster": "/img/proto/reactive-poster.webp",
      "label": "Wireframe walkthrough of the agent's reactive flow.",
      "cap": "Demo of Agent features responding to user requests."
     }
    },
    {
     "t": "img",
     "note": "Prototype demo video: proactive",
     "kind": "video",
     "video": {
      "src": "/img/proto/proactive.mp4",
      "poster": "/img/proto/proactive-poster.webp",
      "label": "Wireframe walkthrough of the agent's proactive flow.",
      "cap": "Demo of Agent features surfacing issues to the user."
     }
    }
   ]
  },
  {
   "t": "h2",
   "h": "Journey maps lose value as their maintenance grows",
   "id": "journey-maps-lose-value-as-their-mainten",
   "nav": "Problem"
  },
  {
   "t": "p",
   "h": "The sponsor operates a B2B customer journey management platform."
  },
  {
   "t": "p",
   "h": "The platform’s users are typically <strong>singular individuals</strong> such as CX strategists or designers given the supplemental task of customer journey map management in addition to their main duties."
  },
  {
   "t": "p",
   "h": "However, without a system for flagging staleness, maintenance would rely on manual and potentially inaccurate review cadences. As a result, a map’s value will inevitably degrade as maintenance workload grows proportionally to journey map content."
  },
  {
   "t": "p",
   "h": "We were asked to conceptualize an AI agent, integrated into the platform, that keeps its journey maps accurate."
  },
  {
   "t": "img",
   "note": "graph of maintenance workload to journey map size",
   "kind": "viz",
   "viz": {
    "kind": "graph",
    "title": "Maintenance workload grows with journey map size",
    "y": "Maintenance workload",
    "x": "Journey map size",
    "linear": true
   }
  },
  {
   "t": "p",
   "h": "<strong>My role:</strong> As UX Designer &amp; Researcher, I <strong>led concept ideation</strong> and contributed to synthesis, wireframing, hi-fi prototyping, and testing. I also ran communication with sponsor leads and platform users, and mentored junior designers on Figma and studio deliverables."
  },
  {
   "t": "h2",
   "h": "Four research focuses, split across two sub-teams",
   "id": "four-research-focuses-split-across-two-s",
   "nav": "Researching"
  },
  {
   "t": "p",
   "h": "To cover each focus within a tight time frame, we split into two sub-teams across two sprints, reconvening to share findings over the following research focuses:"
  },
  {
   "t": "img",
   "note": "Research focuses by sprint",
   "kind": "viz",
   "viz": {
    "kind": "flow",
    "title": "",
    "groups": [
     [
      "Sprint 1",
      2
     ],
     [
      "Sprint 2",
      2
     ]
    ],
    "cols": [
     {
      "items": [
       "Platform's Current State"
      ]
     },
     {
      "items": [
       "Agent Required Components"
      ]
     },
     {
      "items": [
       "Industry Understanding"
      ]
     },
     {
      "items": [
       "Platform User Needs"
      ]
     }
    ]
   }
  },
  {
   "t": "p",
   "h": "I directly contributed to the current state, industry understanding, and platform user needs."
  },
  {
   "t": "h3",
   "h": "My part"
  },
  {
   "t": "p",
   "h": "During my platform audit, I focused on answering the following question:"
  },
  {
   "t": "img",
   "note": "Platform audit: \"How would the maintenance agent be integrated within the platform\" → agent needs, current state of insights, tutorials and AI generation, concept ideas (with my blurred audit board)",
   "kind": "viz",
   "viz": {
    "kind": "finding",
    "q": "How would the maintenance agent exist within the platform in context of what currently exists?",
    "board": "ai-audit",
    "blurred": true,
    "items": [
     [
      "Potential agent platform needs",
      ""
     ],
     [
      "Current state of platform insights, tutorials and AI generation",
      ""
     ],
     [
      "Existing features that can be augmented by agent",
      ""
     ]
    ],
    "lh": "Learnings from audit"
   },
   "img": i1
  },
  {
   "t": "p",
   "h": "I audited one of the four direct journey mapping competitors, focusing on three aspects of the information verification flow:"
  },
  {
   "t": "ul",
   "items": [
    "User Interactions",
    "Internal Reach (to other features)",
    "User Flow Pain Points"
   ]
  },
  {
   "t": "img",
   "note": "Direct competitor: \"How does this particular competitor bring value to their customers through specifically the agent?\" → agent & user interactions, components within platform, pain points (with my blurred analysis)",
   "kind": "viz",
   "viz": {
    "kind": "finding",
    "q": "How does this particular competitor bring value to their customers through specifically the agent?",
    "board": "ai-direct",
    "blurred": true,
    "items": [
     [
      "Agent & user interactions",
      ""
     ],
     [
      "Agent's components within platform",
      ""
     ],
     [
      "Agent's pain points",
      ""
     ]
    ],
    "lh": "Learnings from competitors"
   },
   "img": i2
  },
  {
   "t": "p",
   "h": "I then moved onto analyzing indirect competitors of information verification to better understand the process of how an agent is currently processing information relevancy within the industry."
  },
  {
   "t": "img",
   "note": "Interaction patterns: \"What would the user flow of the agent need to include to be usable?\" → Nielsen 10-heuristic evaluation, content user flows (with my blurred synthesis)",
   "kind": "viz",
   "viz": {
    "kind": "finding",
    "q": "What would the user flow of the agent need to include to be usable?",
    "board": "ai-inter",
    "blurred": true,
    "items": [
     [
      "Time Trust Anchoring",
      ""
     ],
     [
      "Ownership System",
      ""
     ],
     [
      "User Personalization",
      ""
     ]
    ],
    "method": "Evaluated the platform's AI features and interaction patterns with Nielsen's 10 heuristics",
    "lh": "Learnings from competitors"
   },
   "img": i3
  },
  {
   "t": "p",
   "h": "We then examined interaction patterns within knowledge-verification platforms to identify patterns within every information verification flow."
  },
  {
   "t": "h3",
   "h": "Partner Team's Contributions"
  },
  {
   "t": "p",
   "h": "The partner team surveyed the AI components a maintenance agent would require: types of AI, categories of monitoring, and user trust. They also audited platforms that utilize AI to analyze data for feedback and insights."
  },
  {
   "t": "h3",
   "h": "6 interviews, 8 user needs"
  },
  {
   "t": "p",
   "h": "Out of the 6 interview sessions with current platform users, I participated in 3 as either interviewer or note-taker. Through affinity diagramming of all the interviews, we surfaced 8 user needs the agent had to address."
  },
  {
   "t": "img",
   "note": "8 themes with the blurred affinity board: triggers for maintenance / updates, concerns of AI use safety, onboarding & learning patterns, requests of AI automation, AI-feature usage patterns, data-connection patterns, typical reactions to journey map maintenance gaps, current manual processes",
   "kind": "viz",
   "viz": {
    "kind": "finding",
    "q": "6 interviews → 8 user needs the agent had to address",
    "board": "ai-themes",
    "blurred": true,
    "items": [
     [
      "Triggers for maintenance / updates",
      ""
     ],
     [
      "Concerns of AI use safety",
      ""
     ],
     [
      "Onboarding & learning patterns",
      ""
     ],
     [
      "Requests of AI automation",
      ""
     ],
     [
      "AI-feature usage patterns",
      ""
     ],
     [
      "Data-connection patterns",
      ""
     ],
     [
      "Reactions to maintenance gaps",
      ""
     ],
     [
      "Current manual processes",
      ""
     ]
    ]
   },
   "img": i4
  },
  {
   "t": "img",
   "note": "research → design links",
   "kind": "viz",
   "viz": {
    "kind": "rows",
    "title": "What the research carried into the design",
    "head": [
     "Research",
     "Design"
    ],
    "items": [
     {
      "from": "Tools anchor trust to “last verified” timestamps",
      "to": "Every suggestion shows when it was created"
     },
     {
      "from": "Users want AI output they can verify",
      "to": "Every suggestion cites evidence quotes from the user’s own documents"
     },
     {
      "from": "Competitors flag staleness on a schedule, not by context",
      "to": "The agent flags content proactively from connected data"
     },
     {
      "from": "Users personalize maintenance AI with rules",
      "to": "Preference settings for user-defined guidelines"
     }
    ]
   }
  },
  {
   "t": "h2",
   "h": "Key Concept Determination Decisions",
   "id": "key-concept-determination-decisions",
   "nav": "Key decisions"
  },
  {
   "t": "h3",
   "h": "Ideation of Concepts"
  },
  {
   "t": "p",
   "h": "We individually ideated in a Crazy 8’s sprint before walking through each idea and combined the most supported features through group whiteboarding."
  },
  {
   "t": "h3",
   "h": "My Rules-based Direction Pitch"
  },
  {
   "t": "p",
   "h": "During the walkthroughs I pitched a direction built on our recurring theme of user inputs, and went on to lead a rule-based approach to the concept."
  },
  {
   "t": "img",
   "note": "\"Agents like Claude have memory or parameters that tailor their work to a specific user, why not add some subjectivity within the objectivity?\"",
   "kind": "quote",
   "q": "Agents like Claude have memory or parameters that tailor their work to a specific user, why not add some subjectivity within the objectivity?"
  },
  {
   "t": "img",
   "note": "A whiteboarding session I led on a rules-based direction that was not selected as the final concept.",
   "kind": "site",
   "src": [
    i5
   ],
   "alt": [
    "A whiteboarding session I led on a rules-based direction that was not selected as the final concept."
   ]
  },
  {
   "t": "h3",
   "h": "Six proposals narrowed to one agentic system"
  },
  {
   "t": "p",
   "h": "We presented six concept proposals to the sponsor, cited with research evidence. In the end, the sponsor selected two complementary directions they believed best complemented the platform within their current development plans."
  },
  {
   "t": "p",
   "h": "While my direction was not selected, the sponsor asked us to carry its goal and user-defined guidelines into the final agent. They became the agent’s preference settings, where users set how the AI responds and how often it suggests changes."
  },
  {
   "t": "img",
   "note": "decision funnel: 6 concepts → 2 directions selected by the sponsor → 1 agentic system",
   "kind": "viz",
   "viz": {
    "kind": "decision",
    "q": "From six proposals to two directions",
    "seq": true,
    "opts": [
     {
      "t": "6 concepts",
      "l": [
       "Proposed with research evidence"
      ]
     },
     {
      "t": "2 directions",
      "l": [
       "Selected by the sponsor"
      ]
     }
    ]
   }
  },
  {
   "t": "p",
   "h": "We then split the team evenly to develop both concurrently. When we presented the wireframes, the sponsor and we agreed the two overlapped heavily, so we merged them into one panel that holds both the proactive suggestions and the chat agent."
  },
  {
   "t": "img",
   "note": "Highlight the high information retrieval / usage overlap.",
   "kind": "viz",
   "viz": {
    "kind": "flow",
    "title": "Two concepts, one system",
    "cols": [
     {
      "items": [
       "Concept A",
       "Concept B"
      ]
     },
     {
      "items": [
       "Wireframing revealed heavy overlap in information retrieval and usage"
      ]
     },
     {
      "items": [
       "Merged into a single agentic system"
      ]
     }
    ]
   }
  },
  {
   "t": "h3",
   "h": "I led Concept A, following the platform's UI patterns"
  },
  {
   "t": "p",
   "h": "I led the team sketching variations of Concept A, following the sponsor platform’s UI patterns as I provided sketches to refine organization of the concept's features through partner-team and sponsor feedback. The partner team constructed Concept B’s wireframes."
  },
  {
   "t": "row",
   "items": [
    {
     "t": "img",
     "note": "Concept A sketch",
     "kind": "site",
     "src": [
      i6
     ],
     "alt": [
      "Concept A sketch"
     ],
     "label": "Sketch"
    },
    {
     "t": "img",
     "note": "Concept A wireframe",
     "kind": "site",
     "src": [
      i7
     ],
     "alt": [
      "Concept A wireframe"
     ],
     "label": "Wireframe"
    },
    {
     "t": "img",
     "note": "Concept A design system",
     "kind": "site",
     "src": [
      i8
     ],
     "alt": [
      "Concept A design system"
     ],
     "label": "Design system",
     "cap": "Hues removed to help anonymize the company."
    }
   ],
   "seq": true
  },
  {
   "t": "h2",
   "h": "Verifying Prototype with Users",
   "id": "verifying-prototype-with-users",
   "nav": "Verifying"
  },
  {
   "t": "p",
   "h": "After finalizing the high-fidelity prototyping, we wanted to test the concept with real users."
  },
  {
   "t": "h3",
   "h": "Testing with Fellow UX Majors, not Platform Users"
  },
  {
   "t": "p",
   "h": "To avoid setting false expectations about features that might not ship, the sponsor asked us instead each to recruit a UX Design classmate who is familiar with journey mapping as substitute testers."
  },
  {
   "t": "p",
   "h": "We also compared two entry points: a button on the map and a button in the top navigation."
  },
  {
   "t": "img",
   "note": "3 tasks + a reflection round, with the blurred feedback board: Task 1 initial navigation to concept · Task 2 evidence-driven decision-making · Task 3 additional AI agent interactions · Reflections",
   "kind": "viz",
   "viz": {
    "kind": "flow",
    "title": "3 tasks + a reflection round per session",
    "cols": [
     {
      "items": [
       {
        "t": "Task 1",
        "list": [
         "Initial navigation to agent"
        ]
       }
      ]
     },
     {
      "items": [
       {
        "t": "Task 2",
        "list": [
         "Evidence-driven decision-making"
        ]
       }
      ]
     },
     {
      "items": [
       {
        "t": "Task 3",
        "list": [
         "Additional AI agent feature exploration"
        ]
       }
      ]
     },
     {
      "items": [
       {
        "t": "Feedback",
        "list": [
         "General thoughts of concept and user flow"
        ]
       }
      ]
     }
    ]
   }
  },
  {
   "t": "p",
   "h": "Testers rated task difficulty 3 out of 10 on average, valued seeing each suggestion’s source evidence, and found the walkthrough cut clicks."
  },
  {
   "t": "img",
   "note": "testing findings → changes",
   "kind": "viz",
   "viz": {
    "kind": "rows",
    "title": "What testing changed",
    "head": [
     "Finding",
     "Change"
    ],
    "items": [
     {
      "from": "Evidence links weren’t obvious",
      "to": "Styled them like the platform’s other clickable elements"
     },
     {
      "from": "Suggestion cards were text-heavy and small",
      "to": "More spacing and contrast between types of text"
     },
     {
      "from": "Testers mixed up the maintenance agent with the platform’s other AI feature",
      "to": "Placed the agent inside the existing AI chat entry point"
     },
     {
      "from": "Checking a suggestion, then asking the chat about it, took too many steps",
      "to": "Fewer actions between the agent’s features"
     }
    ]
   }
  },
  {
   "t": "h2",
   "h": "Takeaways",
   "id": "takeaways",
   "nav": "Takeaways"
  },
  {
   "t": "h3",
   "h": "Design Decision-Making Related to Platform"
  },
  {
   "t": "p",
   "h": "This project was my first time designing within an existing product context and design system. While first half was exploratory in nature, but the second half focused heavily on the platform’s specific needs, making it natural to narrow down findings to apply to the final product later on. Narrowing down scope has been a challenge subjective from project to project that I had to previously addressed early on when constructing the first set of guidelines for Frogslayer. I now understand that specific factors, like a project’s theme of expansion, hints at its natural window for scope narrowing."
  }
 ]
};
export default data;
