/* Case study content — generated from case-studies-md revise/01-frogslayer-kiosk-guidelines.md. Do not hand-edit; regenerate. */
import i0 from "./images/Guidelines.webp";
import i1 from "./images/Journey_Map.webp";
import i2 from "./images/Final_Prototype.webp";
import i3 from "./images/v2/fs-desk.webp";
import i4 from "./images/v2/fs-comp.webp";
import i5 from "./images/v2/fs-int.webp";
import i6 from "./images/v2/fs-obs.webp";
import i7 from "./images/Base_Wireframes.webp";
import i8 from "./images/Upsell_Iteration.webp";
import i9 from "./images/Reset_Iteration.webp";
import i10 from "./images/Card_Load_Iteration.webp";
import i11 from "./images/Loyalty_Round_1_Iteration.webp";
import i12 from "./images/Final_Start.webp";
import i13 from "./images/Final_Member.webp";
import i14 from "./images/Final_Pay.webp";
import i15 from "./images/Final_Dispensing.webp";

const data = {
 "slug": "frogslayer",
 "title": "Kiosk Interface Design Guidelines",
 "meta": "Fall 2025 · 8 weeks · UX Designer & Researcher",
 "sub": "A cross-industry kiosk design reference for a consultancy’s client engagements",
 "nda": "This case study covers sponsor work protected by a non-disclosure agreement, specifically <strong>the company name, the analyzed competitors, and the AI product specifics are excluded or generalized.</strong>",
 "cover": "Frogslayer",
 "blocks": [
  {
   "t": "h2",
   "h": "Frogslayer extended the partnership past our handoff",
   "id": "frogslayer-extended-the-partnership-past",
   "nav": "Outcome"
  },
  {
   "t": "img",
   "note": "Frogslayer extended the partnership with the Purdue UXD Experience Studio to expand the guideline set past our initial handoff. Fall 2025 · Purdue UXD Experience Studio → Handoff · Continued partnership 19 test sessions · 3 rounds of moderated testing · 6 iterations between rounds",
   "kind": "viz",
   "viz": {
    "kind": "impact",
    "status": "Fall 2025 · Handoff · Continued partnership",
    "outcome": "Frogslayer extended the partnership to expand the guideline set past our initial handoff.",
    "stats": [
     [
      "19",
      "test sessions"
     ],
     [
      "3",
      "rounds of moderated testing"
     ],
     [
      "6",
      "iterations between rounds"
     ]
    ]
   }
  },
  {
   "t": "p",
   "h": "We handed off validated kiosk design guidelines for entertainment and hospitality, with a journey map of the findings and next steps."
  },
  {
   "t": "h3",
   "h": "The final flow: four screens, three rounds of testing"
  },
  {
   "t": "row",
   "items": [
    {
     "t": "img",
     "kind": "site",
     "note": "01 Start",
     "src": [
      i12
     ],
     "alt": [
      "Final flow screen 01 Start"
     ],
     "cap": "01 Start"
    },
    {
     "t": "img",
     "kind": "site",
     "note": "02 Member upsell",
     "src": [
      i13
     ],
     "alt": [
      "Final flow screen 02 Member upsell"
     ],
     "cap": "02 Member upsell"
    },
    {
     "t": "img",
     "kind": "site",
     "note": "03 Payment",
     "src": [
      i14
     ],
     "alt": [
      "Final flow screen 03 Payment"
     ],
     "cap": "03 Payment"
    },
    {
     "t": "img",
     "kind": "site",
     "note": "04 Dispensing",
     "src": [
      i15
     ],
     "alt": [
      "Final flow screen 04 Dispensing"
     ],
     "cap": "04 Dispensing"
    }
   ]
  },
  {
   "t": "h2",
   "h": "Kiosks frustrate users because they have no shared design framework",
   "id": "kiosks-frustrate-users-because-they-have",
   "nav": "Sponsor Context"
  },
  {
   "t": "p",
   "h": "Frogslayer is a custom software firm building guest-facing products for food and entertainment brands."
  },
  {
   "t": "p",
   "h": "Kiosks are increasingly common, yet their design consistently causes user frustration, because there is no standard design framework. We were asked to construct evidence-based kiosk design guidelines."
  },
  {
   "t": "img",
   "note": "kiosk pain points vs. no shared design framework (mobile and web have one, kiosks don't)",
   "kind": "viz",
   "viz": {
    "kind": "compare",
    "title": "Kiosks lack a shared framework",
    "mid": "vs",
    "left": {
     "title": "Mobile & web",
     "icon": "check",
     "items": [
      "Shared design frameworks",
      "Known patterns users trust"
     ]
    },
    "right": {
     "title": "Kiosks",
     "icon": "alert",
     "items": [
      "No standard design framework",
      "Same usability pain points recur"
     ]
    }
   }
  },
  {
   "t": "p",
   "h": "<strong>My role:</strong> As UX Designer &amp; Researcher, I researched kiosk design, built the base user flow and testing prototype, and iterated across three testing rounds. I was also the primary contact with Frogslayer’s product team and co-led internal planning."
  },
  {
   "t": "h2",
   "h": "A vague request became four focuses and two perspectives",
   "id": "a-vague-request-became-four-focuses-and-",
   "nav": "Researching"
  },
  {
   "t": "p",
   "h": "The request arrived vague: “design kiosk interface guidelines.” Auditing Frogslayer’s existing prototype with their product team, we settled on four focuses: internal ergonomics, hospitality &amp; entertainment, loyalty programs, and external environmental factors."
  },
  {
   "t": "p",
   "h": "We covered two perspectives: how businesses build kiosks, and how users experience them."
  },
  {
   "t": "img",
   "note": "producer side (2 questions) → consumer side (2 questions) research map",
   "kind": "viz",
   "viz": {
    "kind": "flow",
    "title": "Two perspectives: how businesses build kiosks, and how users experience them",
    "cols": [
     {
      "label": "Producer side",
      "items": [
       "What makes up a kiosk interface?",
       "How are companies designing kiosk interfaces today?"
      ]
     },
     {
      "label": "Consumer side",
      "items": [
       "How do users currently interact with kiosks?",
       "How do users actually behave on kiosks in context?"
      ]
     }
    ]
   }
  },
  {
   "t": "h3",
   "h": "What the research surfaced"
  },
  {
   "t": "p",
   "h": "Each method gets one visual: its question, a thumbnail of the board, and its findings."
  },
  {
   "t": "img",
   "note": "Secondary research: \"What makes up a kiosk interface?\" → usability challenges, design pitfalls, function over discoverability (with my secondary-research board)",
   "kind": "viz",
   "viz": {
    "kind": "finding",
    "q": "What makes up a kiosk interface?",
    "board": "fs-desk",
    "blurred": false,
    "items": [
     [
      "Usability challenges",
      "Slow tasks, noise, unclear affordances"
     ],
     [
      "Design pitfalls",
      "Inconsistent targets, low contrast, inaccessible heights"
     ],
     [
      "Function over discoverability",
      "Built for transactions, not exploration"
     ]
    ]
   },
   "img": i3
  },
  {
   "t": "img",
   "note": "Competitive analysis: \"How are companies designing kiosk interfaces today?\" → purpose labelled at the top, elements clustered center-screen, edges left empty as the opportunity gap (with my competitive-analysis board)",
   "kind": "viz",
   "viz": {
    "kind": "finding",
    "q": "How are companies designing kiosk interfaces today?",
    "board": "fs-comp",
    "blurred": false,
    "items": [
     [
      "Purpose labelled at the top of each screen",
      ""
     ],
     [
      "Elements clustered center-screen, named in one or two words",
      ""
     ],
     [
      "Opportunity gap: the edges are left empty",
      ""
     ]
    ]
   },
   "img": i4
  },
  {
   "t": "img",
   "note": "Interviews & survey: \"How do users currently interact with kiosks?\" → confidence from familiarity, confusion from overwhelming options, loyalty programs rarely used (with my interview notes)",
   "kind": "viz",
   "viz": {
    "kind": "finding",
    "q": "How do users currently interact with kiosks?",
    "board": "fs-int",
    "blurred": false,
    "items": [
     [
      "Confidence from familiarity",
      "Kiosks read as familiar touch-screen patterns"
     ],
     [
      "Confusion from overwhelming options",
      "Too many or poorly labelled choices"
     ],
     [
      "Loyalty programs rarely used",
      "Not worth it, annoying sign-up, forgotten"
     ]
    ]
   },
   "img": i5
  },
  {
   "t": "img",
   "note": "Field observations: \"How do users actually behave on kiosks in context?\" → payment confusion, lag and wasted screen space, countdown sounds (with the journey map from my session)",
   "kind": "viz",
   "viz": {
    "kind": "finding",
    "q": "How do users actually behave on kiosks in context?",
    "board": "fs-obs",
    "blurred": false,
    "items": [
     [
      "Payment confusion",
      "Tap vs. swipe vs. insert, and which reader"
     ],
     [
      "Lag & wasted screen space",
      "Disrupted flow, hid key information"
     ],
     [
      "Countdown sounds",
      "Abrupt audio lowered confidence"
     ]
    ]
   },
   "img": i6
  },
  {
   "t": "p",
   "h": "We reviewed literature on interface elements, consumer psychology, loyalty programs, and physical constraints. We audited kiosk-industry sites, reviews, and imagery for shared conventions and gaps. Interviews gave firsthand stories; a survey with the same questions reached more users. We observed 4 participants at an indoor entertainment center buying a play card and reloading a balance, mapping each session as a journey map."
  },
  {
   "t": "h2",
   "h": "The observed arcade flow became the test prototype",
   "id": "the-observed-arcade-flow-became-the-test",
   "nav": "Ideating"
  },
  {
   "t": "p",
   "h": "We each sketched arcade kiosk flows, then voted on which features to test."
  },
  {
   "t": "img",
   "note": "pain points from field observations → selected feature themes (onboarding assistance, clear affordances through consistent UI)",
   "kind": "viz",
   "viz": {
    "kind": "flow",
    "title": "Field-observation pain points → feature themes to test",
    "cols": [
     {
      "label": "Pain points",
      "items": [
       "Payment interactions with text-only instructions",
       "Auditory countdown cues threatening a restart"
      ]
     },
     {
      "label": "Feature themes",
      "items": [
       "Onboarding assistance",
       "Clear affordances through consistent UI"
      ]
     }
    ]
   }
  },
  {
   "t": "p",
   "h": "We reused the observed arcade flow as the base, so the wireframe became a testable prototype quickly."
  },
  {
   "t": "img",
   "note": "Wireframed user flow addressing the significant pain points from user observations.",
   "kind": "site",
   "src": [
    i7
   ],
   "alt": [
    "Wireframed user flow addressing the significant pain points from user observations."
   ]
  },
  {
   "t": "h2",
   "h": "Key decisions",
   "id": "key-decisions",
   "nav": "Key decisions"
  },
  {
   "t": "h3",
   "h": "Upsells won over tiers for hesitant users"
  },
  {
   "t": "p",
   "h": "Most Round 1 users skipped the member button, so membership became a pop-up used to A/B test two loyalty models. Upsells engaged hesitant users, but “might be a catch” mistrust surfaced, so I chose upsells and clarified prices and deals."
  },
  {
   "t": "img",
   "note": "decision: tier-based (upgrade for perks) vs. upsell-based (spend $20, play with $25, chosen) + why",
   "kind": "viz",
   "viz": {
    "kind": "decision",
    "q": "Which loyalty model gets hesitant users to join?",
    "opts": [
     {
      "t": "Tier-based",
      "l": [
       "Upgrade for perks"
      ],
      "tag": "Round 2 · A"
     },
     {
      "t": "Upsell-based",
      "l": [
       "Spend $20, play with $25"
      ],
      "tag": "Chosen",
      "on": true
     }
    ]
   }
  },
  {
   "t": "img",
   "note": "Before and after of the loyalty pop-up — original tiers A/B with unclear pricing on the left, upsells-only version with clarified prices on the right.",
   "kind": "site",
   "src": [
    i8
   ],
   "alt": [
    "Before and after of the loyalty pop-up — original tiers A/B with unclear pricing on the left, upsells-only version with clarified prices on the right."
   ]
  },
  {
   "t": "p",
   "h": "The loyalty program changed most across rounds, to counter users’ suspicion that membership costs money."
  },
  {
   "t": "h3",
   "h": "An unused reset button became sign-in"
  },
  {
   "t": "p",
   "h": "The reset button went unused in every session, so it was replaced with a sign-in button."
  },
  {
   "t": "img",
   "note": "Before and after of the interface — original screen with the unused reset button on the left, the same screen with a sign-in button in its place on the right.",
   "kind": "site",
   "src": [
    i9
   ],
   "alt": [
    "Before and after of the interface — original screen with the unused reset button on the left, the same screen with a sign-in button in its place on the right."
   ]
  },
  {
   "t": "h2",
   "h": "The prototype was a research instrument, changed between rounds",
   "id": "the-prototype-was-a-research-instrument-",
   "nav": "Verifying"
  },
  {
   "t": "p",
   "h": "The prototype was a research instrument, changed between rounds to probe specific findings."
  },
  {
   "t": "h4",
   "h": "Round 1 (7 users)"
  },
  {
   "t": "p",
   "h": "Checked that the PMU felt like a busy arcade, and watched first interactions."
  },
  {
   "t": "ul",
   "items": [
    "<strong>Card-Loading Page</strong>: cognitive overload → simplified to match the rest of the flow",
    "<strong>Loyalty Pop-up</strong>: resistance to signup, confusion about an entry fee → pop-up comparing member tiers and deals",
    "<strong>Ending Page</strong>: orientation broke consistency → flipped from vertical to horizontal",
    "<strong>Payment Buttons</strong>: read as different elements → matched to the button system"
   ]
  },
  {
   "t": "img",
   "note": "Before and after of the card-loading selection page — original crowded layout on the left, simplified version on the right.",
   "kind": "site",
   "src": [
    i10
   ],
   "alt": [
    "Before and after of the card-loading selection page — original crowded layout on the left, simplified version on the right."
   ]
  },
  {
   "t": "img",
   "note": "Before and after of the loyalty-program introduction — original in-flow prompt on the left, the new pop-up with tiers and deals on the right.",
   "kind": "site",
   "src": [
    i11
   ],
   "alt": [
    "Before and after of the loyalty-program introduction — original in-flow prompt on the left, the new pop-up with tiers and deals on the right."
   ]
  },
  {
   "t": "h4",
   "h": "Round 2 (7 users · A/B test)"
  },
  {
   "t": "p",
   "h": "Loyalty upsells and the reset button, covered in Key decisions above."
  },
  {
   "t": "h4",
   "h": "Round 3 (5 users · final validation)"
  },
  {
   "t": "p",
   "h": "Round 2’s iterations held, so findings went straight into the guidelines."
  },
  {
   "t": "img",
   "note": "4 findings → guideline table: one-at-a-time instructions felt intuitive; \"Join for Free\" missed while skimming → key info at the top; memberships rejected as costly → cost transparency; colors guided the flow",
   "kind": "viz",
   "viz": {
    "kind": "rows",
    "title": "Round 3 findings → guideline",
    "head": [
     "FINDING",
     "GUIDELINE"
    ],
    "items": [
     {
      "to": "Give one instruction at a time",
      "from": "One-at-a-time instructions felt intuitive"
     },
     {
      "to": "Put key information at the top of membership prompts",
      "from": "“Join for Free” missed while skimming"
     },
     {
      "to": "Show cost transparently on membership prompts",
      "from": "Memberships rejected as costly"
     },
     {
      "to": "Use contrast to guide the flow",
      "from": "Colors guided users through the flow"
     }
    ]
   }
  },
  {
   "t": "img",
   "note": "A set of kiosk design guidelines for hospitality and entertainment kiosks, formatted after NN/g's heuristics.",
   "kind": "site",
   "src": [
    i0
   ],
   "alt": [
    "A set of kiosk design guidelines for hospitality and entertainment kiosks, formatted after NN/g's heuristics."
   ]
  },
  {
   "t": "img",
   "note": "A journey map of the project's final validated user flow, capturing emotion dips and reference insights.",
   "kind": "site",
   "src": [
    i1
   ],
   "alt": [
    "A journey map of the project's final validated user flow, capturing emotion dips and reference insights."
   ]
  },
  {
   "t": "h2",
   "h": "Takeaways",
   "id": "takeaways",
   "nav": "Takeaways"
  },
  {
   "t": "h3",
   "h": "Prototype as Research Instrument"
  },
  {
   "t": "p",
   "h": "Designing a prototype as a research tool, not a product, meant prioritizing verification over aesthetics."
  },
  {
   "t": "h3",
   "h": "Environment as Design Material"
  },
  {
   "t": "p",
   "h": "Testing in a consistently busy campus building showed me that user feedback has to be read in the context of its environment."
  }
 ]
};
export default data;
