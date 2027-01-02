<!-- Source: next-site/app/projects/ai-journey-agent/page.tsx · converted 2026-12-21 · restructured 2027-01-01: impact-first, claim headings, decisions (review tags) -->

> **Review key:** anything tagged **[to review]** is a suggested change from Claude: a heading reworded as a takeaway, a section moved or merged, or a new visual note. The original heading is kept after "was". Untagged text is yours, unchanged.

> **Editing visuals:** each "Visual text (as live)" block is the wording on the page. Keep the line shapes: **Title** on its own line · flow diagrams: "- Column 1: box | box" (a box's sub-lines after ": ", split with ";") and "- Headers: Sprint 1 (columns 1–2) | …" · numbers: "- **6** label" · decisions: "- [Tag] Title — line; line" · lists: "- Item — detail" · tables: "- Finding → Change". Adding or removing a line adds or removes that box/row.

# Conceptualizing an AI Maintenance Agent for Customer Journey Maps

*Spring 2026 · 8 weeks · UX Designer & Researcher*

An agentic AI concept for keeping customer journey maps accurate over time

> **NDA:** This case study covers sponsor work protected by a non-disclosure agreement, specifically the **sponsor company’s identity, product name, and prototype features are anonymized or generalized.**

## The concept went into beta a month after handoff [to review · was "Outcome"]

After the concept was handed off, the sponsor's product team then **moved the AI maintenance agent concept into beta a month after.**

Spring 2026 · Sponsor platform → Concept Prototype · Beta Development

*[Image: impact strip: 6 user interviews · 8 themes the agent had to address · 6 concepts → 1 agentic system (Figma: Impact-first › AI journey agent · Impact)]* **[to review: new stat row]**

> **Visual text (as live):**
> - **6** platform user interviews
> - **8** user needs accounted for
> - **6 → 1** concepts to one agentic system


We delivered a high-fidelity prototype and design-principle documentation to the sponsor’s leadership for an AI agent that keeps their journey maps accurate and trustworthy.

*[Image: Final design: agent suggestions beside the journey map, blurred for NDA]* **[to review: final hi-fi screen from the team documentation, blurred for NDA]**

> **Caption:** Hues removed to help anonymize the company.

## From wireframe to prototype [to review · moved up from "Concept A"]

- *[Image: Prototype demo video: reactive]*
- *[Image: Prototype demo video: proactive]*

**[to review: the strongest design visuals now come first]**

## Journey maps lose value as their maintenance grows [to review · was "Company Context" + "The Problem", merged]

The sponsor operates a B2B customer journey management platform.

The platform’s users are typically **singular individuals** such as CX strategists or designers given the supplemental task of customer journey map management in addition to their main duties. 


However, without a system for flagging staleness, maintenance would rely on manual and potentially inaccurate review cadences. As a result, a map’s value will inevitably degrade as maintenance workload grows proportionally to journey map content.

We were asked to conceptualize an AI agent, integrated into the platform, that keeps its journey maps accurate.

*[Image: graph of maintenance workload to journey map size]*

> **Visual text (as live):**
> **Maintenance workload grows with journey map size**
> - Y axis: Maintenance workload
> - X axis: Journey map size


**My role:** As UX Designer & Researcher, I **led concept ideation** and contributed to synthesis, wireframing, hi-fi prototyping, and testing. I also ran communication with sponsor leads and platform users, and mentored junior designers on Figma and studio deliverables.

## Four research focuses, split across two sub-teams

To cover each focus within a tight time frame, we split into two sub-teams across two sprints, reconvening to share findings over the following research focuses:

*[Image: Research focuses by sprint]*

> **Visual text (as live):**
> - Headers: Sprint 1 (columns 1–2) | Sprint 2 (columns 3–4)
> - Column 1: Platform's Current State
> - Column 2: Agent Required Components
> - Column 3: Industry Understanding
> - Column 4: Platform User Needs


I directly contributed to the current state, industry understanding, and platform user needs.

### My part

During my platform audit, I focused on answering the following question:

*[Image: Platform audit: "How would the maintenance agent be integrated within the platform" → agent needs, current state of insights, tutorials and AI generation, concept ideas (with my blurred audit board)]*

> **Visual text (as live):**
> **How would the maintenance agent exist within the platform in context of what currently exists?**


Learnings from audit:
> - Potential agent platform needs
> - Current state of platform insights, tutorials and AI generation
> - Existing features that can be augmented by agent

I audited one of the four direct journey mapping competitors, focusing on three aspects of the information verification flow:

> - User Interactions
> - Internal Reach (to other features)
> - User Flow Pain Points

*[Image: Direct competitor: "How does this particular competitor bring value to their customers through specifically the agent?" → agent & user interactions, components within platform, pain points (with my blurred analysis)]*

> **Visual text (as live):**
> **How does this particular competitor bring value to their customers through specifically the agent?**


Learnings from competitors:
> - Agent & user interactions
> - Agent's components within platform
> - Agent's pain points

I then moved onto analyzing indirect competitors of information verification to better understand the process of how an agent is currently processing information relevancy within the industry.

*[Image: Interaction patterns: "What would the user flow of the agent need to include to be usable?" → Nielsen 10-heuristic evaluation, content user flows (with my blurred synthesis)]*

> **Visual text (as live):**
> **What would the user flow of the agent need to include to be usable?**
> - Evaluated the platform's AI features and interaction patterns with Nielsen's 10 heuristics


Learnings from competitors:
> - Time Trust Anchoring
> - Ownership System
> - User Personalization

We then examined interaction patterns within knowledge-verification platforms to identify patterns within every information verification flow.

### Partner Team's Contributions

The partner team surveyed the AI components a maintenance agent would require: types of AI, categories of monitoring, and user trust. They also audited platforms that utilize AI to analyze data for feedback and insights.

### 6 interviews, 8 user needs

Out of the 6 interview sessions with current platform users, I participated in 3 as either interviewer or note-taker. Through affinity diagramming of all the interviews, we surfaced 8 user needs the agent had to address.

*[Image: 8 themes with the blurred affinity board: triggers for maintenance / updates, concerns of AI use safety, onboarding & learning patterns, requests of AI automation, AI-feature usage patterns, data-connection patterns, typical reactions to journey map maintenance gaps, current manual processes]*

> **Visual text (as live):**
> **6 interviews → 8 user needs the agent had to address**
> - Triggers for maintenance / updates
> - Concerns of AI use safety
> - Onboarding & learning patterns
> - Requests of AI automation
> - AI-feature usage patterns
> - Data-connection patterns
> - Reactions to maintenance gaps
> - Current manual processes


*[Image: research → design links]* **[to review: added from the team documentation]**

> **Visual text (as live):**
> **What the research carried into the design**
> - Header: Research → Design
> - Tools anchor trust to “last verified” timestamps → Every suggestion shows when it was created
> - Users want AI output they can verify → Every suggestion cites evidence quotes from the user’s own documents
> - Competitors flag staleness on a schedule, not by context → The agent flags content proactively from connected data
> - Users personalize maintenance AI with rules → Preference settings for user-defined guidelines


## Key Concept Determination Decisions [to review · new section pulling decisions out of Ideating and Verifying]

### Ideation of Concepts

We individually ideated in a Crazy 8’s sprint before walking through each idea and combined the most supported features through group whiteboarding. 

### My Rules-based Direction Pitch

During the walkthroughs I pitched a direction built on our recurring theme of user inputs, and went on to lead a rule-based approach to the concept.

*[Image: "Agents like Claude have memory or parameters that tailor their work to a specific user, why not add some subjectivity within the objectivity?"]* **[to review: keep as a pull quote in the text rather than an image]**

*[Image: A whiteboarding session I led on a rules-based direction that was not selected as the final concept.]*

**[to review: the Crazy 8's and whiteboard-sketch images are cut]**

### Six proposals narrowed to one agentic system [to review · was "Proposing Concepts" + "Eventual Merging of Wireframes into One System"]

We presented six concept proposals to the sponsor, cited with research evidence. In the end, the sponsor selected two complementary directions they believed best complemented the platform within their current development plans. 

While my direction was not selected, the sponsor asked us to carry its goal and user-defined guidelines into the final agent. They became the agent’s preference settings, where users set how the AI responds and how often it suggests changes. **[to review: added from the team documentation]**

*[Image: decision funnel: 6 concepts → 2 directions selected by the sponsor → 1 agentic system (Figma: Impact-first › AI agent · Concept funnel)]*

> **Visual text (as live):**
> **From six proposals to two directions**
> - 6 concepts — Proposed with research evidence
> - 2 directions — Selected by the sponsor


We then split the team evenly to develop both concurrently. When we presented the wireframes, the sponsor and we agreed the two overlapped heavily, so we merged them into one panel that holds both the proactive suggestions and the chat agent. **[to review: added from the team documentation]**

*[Image: Highlight the high information retrieval / usage overlap.]*

> **Visual text (as live):**
> **Two concepts, one system**
> - Column 1: Concept A | Concept B
> - Column 2: Wireframing revealed heavy overlap in information retrieval and usage
> - Column 3: Merged into a single agentic system


### I led Concept A, following the platform's UI patterns [to review · was "Concept A"]

I led the team sketching variations of Concept A, following the sponsor platform’s UI patterns as I provided sketches to refine organization of the concept's features through partner-team and sponsor feedback. The partner team constructed Concept B’s wireframes.

- *[Image: Concept A sketch]*
> **Label:** Sketch
- *[Image: Concept A wireframe]*
> **Label:** Wireframe
- *[Image: Concept A design system]*
> **Label:** Design system
> **Caption:** Hues removed to help anonymize the company.
> **Row:** sequence



## Verifying Prototype with Users [to review · was "Verifying" / "Hi-Fi Prototyping"]

After finalizing the high-fidelity prototyping, we wanted to test the concept with real users.

### Testing with Fellow UX Majors, not Platform Users 

To avoid setting false expectations about features that might not ship, the sponsor asked us instead each to recruit a UX Design classmate who is familiar with journey mapping as substitute testers.

We also compared two entry points: a button on the map and a button in the top navigation. **[to review: added from the team documentation]**

*[Image: 3 tasks + a reflection round, with the blurred feedback board: Task 1 initial navigation to concept · Task 2 evidence-driven decision-making · Task 3 additional AI agent interactions · Reflections]*

> **Visual text (as live):**
> **3 tasks + a reflection round per session**
> - Column 1: Task 1: Initial navigation to agent
> - Column 2: Task 2: Evidence-driven decision-making
> - Column 3: Task 3: Additional AI agent feature exploration
> - Column 4: Feedback: General thoughts of concept and user flow


Testers rated task difficulty 3 out of 10 on average, valued seeing each suggestion’s source evidence, and found the walkthrough cut clicks. **[to review: added from the team documentation]**

*[Image: testing findings → changes]*

> **Visual text (as live):**
> **What testing changed**
> - Header: Finding → Change
> - Evidence links weren’t obvious → Styled them like the platform’s other clickable elements
> - Suggestion cards were text-heavy and small → More spacing and contrast between types of text
> - Testers mixed up the maintenance agent with the platform’s other AI feature → Placed the agent inside the existing AI chat entry point
> - Checking a suggestion, then asking the chat about it, took too many steps → Fewer actions between the agent’s features


## Takeaways

### Design Decision-Making Related to Platform

This project was my first time designing within an existing product context and design system. While first half was exploratory in nature, but the second half focused heavily on the platform’s specific needs, making it natural to narrow down findings to apply to the final product later on. Narrowing down scope has been a challenge subjective from project to project that I had to previously addressed early on when constructing the first set of guidelines for Frogslayer. I now understand that specific factors, like a project’s theme of expansion, hints at its natural window for scope narrowing.

Worked on this project while designing a **Purdue Research Collaboration Platform**

---

## Recruiter read: weaknesses

**Skim test (30 seconds):** the best outcome of the five ("moved into beta a month after handoff"). After that, the page loses the reader in who-did-what labels.

1. **The final design is never shown.** Concept B is hidden (partner team's work), the merged concept isn't described, and the hi-fi prototype gets one sentence with no image. A recruiter finishes without seeing what went to beta.
2. **The "Me / Partner team" tags crowd the page.** Being honest about credit is good, but nearly every subsection starts with a tag. The page reads as accounting instead of a story, and your own part ends up looking like the smaller half.
3. **Testing stops before the results.** It lists 3 tasks and the substitute testers (classmates), then goes straight to Takeaways. There are no findings, no iterations, and no tester count.
4. **Your strongest leadership moments are undersold.** You led concept ideation, led Concept A, ran sponsor communication, and mentored junior designers. These sit in My Role but never show up as decisions in the story. The one direction you led (rule-based) is shown as "not selected."
5. **The Takeaway is abstract.** "A project's theme of expansion hints at its natural window for scope narrowing" is hard to parse and points to a different project (Frogslayer).

**Copy to fix (several, and recruiters notice):** "B22B" (should be B2B), "determine the agent would accessed", "proposals… with cited with research evidence", "revelaing", "we decided to merged", "comprising of", "walking through each ideas", "While first half was exploratory…, but…".

**Give more weight to:** the problem, then six proposals, then the sponsor's pick, then merging into one system, then beta. Show at least a blurred or redrawn view of the merged concept, and add one or two test findings with what changed.
