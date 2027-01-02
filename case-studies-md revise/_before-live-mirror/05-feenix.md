<!-- Source: next-site/app/projects/feenix/page.tsx · converted 2026-12-21 · revised 2027-01-01: text cut, visuals noted · restructured 2027-01-01: impact-first, claim headings, decisions (review tags) -->

> **Review key:** anything tagged **[to review]** is a suggested change from Claude: a heading reworded as a takeaway, a section moved or merged, or a new visual note. The original heading is kept after "was". Untagged text is yours, unchanged.

> **Editing visuals:** each "Visual text (as live)" block is the wording on the page. Keep the line shapes: **Title** on its own line · flow diagrams: "- Column 1: box | box" (a box's sub-lines after ": ", split with ";") and "- Headers: Sprint 1 (columns 1–2) | …" · numbers: "- **6** label" · decisions: "- [Tag] Title — line; line" · lists: "- Item — detail" · tables: "- Finding → Change". Adding or removing a line adds or removes that box/row.

# Constructing a Minecraft Server Hosting Platform Applicable To Any Level of Experience

*Feenix Group · 2026–27 · UX Lead, Frontend*

A general user server hosting platform built with features requested by Feenix and refined through an audit of two competitors

> **NDA:** This case study covers sponsor work protected by a non-disclosure agreement, specifically **sponsor-internal requirements, unreleased platform features, and team artifacts are excluded or generalized.**

## A Phase 1 platform to register, create and manage a Minecraft server [to review · was "Outcome"]

The sponsor’s Phase 1 goal is **a working platform where users can securely register, create a Minecraft server, have it set up automatically, and manage it through the web app.**

Phase 1 MVP · 2026–27 · in progress

*[Image: impact strip: 17 competitor features → 6 maintenance sections · 2 competitors audited · 6 test tasks (Figma: Impact-first › Feenix · Impact)]* **[to review: new stat row]**

> **Visual text (as live):**
> - **17 → 6** competitor features to maintenance sections
> - **2** competitors audited
> - **6** test tasks


## Where the design landed [to review · new section; final wireframes moved up from Testing]

- *[Image — Create your first server: The empty state before any server exists, with a single Create server action.]*
- *[Image — Phase 1 · Seeds only: World setup for Phase 1: world configuration and a list of world blueprints, with no import option.]*
- *[Image — Server software: Server software as cards, each stating what it is best for and its limits.]*

**[to review: three final screens shown first; they also stay paired with their earlier versions below]**

## Minecraft is simple to play, but hosting a server can overwhelm a beginner [to review · was "Problem Statement" + "Overview", merged]

Minecraft is simple to play, but hosting and managing a server can overwhelm a beginner.

*[Image: playing Minecraft (simple) vs. hosting a server (many steps)]*

> **Visual text (as live):**
> **Playing vs. hosting**
> - Playing Minecraft: Simple to operate
> - Hosting a server: Setup, settings, players, backups; Can overwhelm a beginner
> - Between: vs


Feenix Group, an international gaming and youth-culture agency known for Roblox projects, partnered with Purdue’s Data Mine to build a scalable Minecraft hosting platform with free and premium hosting, over two phases.

*[Image: Phase 1 MVP (registration, server creation, maintenance, backup, in one accessible dashboard) → Phase 2 (plugins & modpacks, automatic backup, premium & subscriptions, further Discord integration)]*

> **Visual text (as live):**
> **Two phases**
> - Column 1 (Phase 1 MVP · one accessible dashboard): Registration | Server creation | Maintenance | Backup
> - Column 2 (Phase 2): Plugins & modpacks | Automatic backup | Premium & subscriptions | Further Discord integration


**My role:** As UX designer and frontend developer, I designed the information architecture, flows, and interface, and built the frontend with the data, backend, and infrastructure teams. **[to review: role kept as one line; the logo, project-brief board and team diagram are cut]**

## Two competitors' 17 features condensed into 6 sections [to review · was "Researching"]

I audited Aternos and Play.Hosting’s sign-in, creation, and management flows against Feenix’s requests. Modifying a server’s seed stood out as a gap.

*[Image: Competitor audit: "What does a hosting platform need from a user's account and server setup?" → sign-in, creation and management flows · gap: modifying a server's seed · 17 features → 6 sections (Figma: Skim versions › Feenix · Competitor audit)]* **[to review: question image merged in; add a thumbnail of the competitor screens]**

> **Visual text (as live):**
> **What does a hosting platform need from a user's account and server setup?**
> - Sign-in, creation and management flows — Aternos and Play.Hosting, audited against Feenix's requests
> - Gap: modifying a server's seed
> - 17 competitor features → 6 maintenance sections — Console · World · Players · Admin · Backup · Software


*[Image: 10 Aternos + 7 Play.Hosting features + Feenix requests → 6 sections: Console, World, Players, Admin, Backup, Software]*

> **Visual text (as live):**
> **17 competitor features → 6 maintenance sections**
> - Column 1: Aternos, 10 features | Play.Hosting, 7 features | Feenix requests
> - Column 2: Mapped and condensed
> - Column 3: Console | World | Players | Admin | Backup | Software


- *[Image — Both platforms' Sign-in: Sign-in screens from Aternos and play.hosting side by side.]*
- *[Image — Maintenance, both platforms: Server maintenance screens captured across both competitors.]*

**[to review: the two single-dashboard images and the Aternos-only maintenance image are cut; the two comparison images stay]**

## Key decisions [to review · new section pulling decisions out of Designing and Testing]

### Sign-in built on accounts gamers already have [to review · was "Designing the Account Flows"]

I pitched sign-in around accounts gamers already have.

*[Image: icons of 3 sign-in options: Google (most common), Microsoft (Minecraft accounts), Discord (gaming communities)]*

> **Visual text (as live):**
> **Sign-in options**
> - Google: The account most people have
> - Microsoft: Where Minecraft accounts live
> - Discord: Where gaming communities are


*[Image: cross-team feedback → change: "4 and 8 character minimums" → username/password rules; "stop bots" → Captcha]*

> **Visual text (as live):**
> **Cross-team auth feedback**
> - Header: FEEDBACK → CHANGE
> - “The standard username and password requirement is 4 and 8 characters” → Username and password requirements
> - “We need to ensure bots are not able to make accounts” → Captcha against bots


### Staged creation pages let the world stage wait for Phase 2 [to review · was "Simplifying Server Creation into Staged Pages"]

I condensed competitors’ creation stages and added a world stage (seed or biome, blueprints, spawn preview). Approved, but moved to Phase 2; staged pages let us set it aside.

*[Image: Server creation: General → World setup (Phase 2) → Backup, with the feature inventory and flow sketch board (Figma: Skim versions › Feenix · Server creation)]* **[to review: stages diagram + inventory board + flow sketch merged into one visual]**

> **Visual text (as live):**
> **Server creation in staged pages**
> - Aternos: Minecraft edition; Server name + message; Blueprint; Backup
> - Play.hosting: Where to connect the server; Server privacy; Whitelist (optional); Admins (optional); Sub-domain invitation
> - Feenix: Server name + message; Checker for the most recent Minecraft versions; Backup location; Whitelist / ban list / admin access, maybe after the server is created (Not included: Bedrock / mobile, since the main focus is vanilla)
> - Idea: Idea: world seeds: A user might want to select or tailor the world seed, add their own, and view the spawn point.
> - Stage: General
> - Stage: World setup: Seed or biome, blueprints, spawn preview · moved to Phase 2
> - Stage: Backup


### A two-tier sidebar keeps every section one click away [to review · was "A Dashboard for Managing Many Servers"]

I referenced Discord’s two-tier sidebar so maintenance features stay one click away across servers.

*[Image: two-strip sidebar diagram: primary strip = servers you own/admin, secondary strip = the selected server's sections, ordered by use]*

> **Visual text (as live):**
> **Two strips, one click**
> - Column 1 (Primary strip): Servers you own or admin
> - Column 2 (Secondary strip): The selected server's sections, ordered by use: Console · World · Players · Admin · Backup · Software


- *[Image — First pass: First side navigation sketch.]*
- *[Image — Final pass: Final side navigation sketch.]*

**[to review: the references and early-idea images are cut, keeping first vs. final]**

### World imports deferred after sponsor review [to review · was "Deferring World Imports After Sponsor Review"]

Feenix advised not to rush world imports (.zip, .mcworld): secure uploads need testing the timeline couldn’t cover.

*[Image: decision: Phase 1 seeds only (chosen) vs. Phase 2 imports & custom builds (deferred) + why (Figma: Impact-first › Feenix · World imports)]* **[to review: replaces the world-setup-by-phase diagram]**

> **Visual text (as live):**
> **Should world imports ship in Phase 1?**
> - [Chosen] Phase 1: seeds only — World configuration + blueprint list
> - [Deferred] Phase 2: imports & custom builds — .zip / .mcworld imports, biome and custom build tabs


- *[Image — Phase 2 · Imports & custom builds: World setup for Phase 2: an import option, biome and custom build tabs, and a selected-blueprint summary.]*

### Server settings made quicker to scan [to review · was "Making Server Settings Quicker to Scan"]

Software became cards with best-for and limits (plugins first, for premium), versions got tags for what each adds (no official Minecraft visuals), and logs became one run log per the infrastructure plan.

*[Image: decision: plain dropdown (before) → cards with best-for and limits (after) (Figma: Impact-first › Feenix · Server software)]*

> **Visual text (as live):**
> **Making server settings quicker to scan**
> - [Before] Plain dropdown — Vanilla, Paper, Fabric, Forge
> - [After] Cards — Each states what it is best for and its limits


- *[Image — Release version: Java version picker listing releases by name. / Release version picker with each release tagged by biome, structure, mob and item changes.]*
- *[Image — Server log: Previous server sessions, listing several past logs. / A single server run log.]*

### Main actions share one width across all six sections [to review · was "Making the Six Sections Agree With Each Other"]

I moved the server icon and message into World settings and aligned Players, Admin, Backup, and Console to the same main-action placement.

Building the frontend showed what mockups hide: one button rendered at two widths. Main actions now share one width, and field headers no longer match body text weight.

*[Image: before: same button at 316px and 380px in different rails → after: one width, centred, back stacked under forward]*

> **Visual text (as live):**
> **One button width**
> - Before: Same button at 316px in one rail; and 380px in another; Back and forward side by side
> - After: One width, centred in any rail; Back stacked under forward; Field headers no longer match body weight
> - Between: →


## Sketches to wireframes in Feenix's design system [to review · was part of "Designing the Account Flows" + "Six sections, sketched / resolved"]

- *[Image — First pass: First hand sketch of the create account screen.]*
- *[Image — Final pass: Final create account sketch.]*

The login page doubles as a quick sign-in and an introduction for new visitors.

Sketches became wireframes in Feenix’s design system.

- *[Image — Create account flow: Wireframe of the full create account flow.]*
- *[Image — Recover account flow: Wireframe of the full account recovery flow.]*
- *[Image — Integration of Captcha: Integration of Captcha visible on localhost]*

After I built the frontend, teammates added Captcha and a minimum-age check.

**Six sections, resolved** (team feedback: failure states, grouped elements, icon buttons)

- *[Image — Console: Final console section sketch.]*
- *[Image — World: Final world section sketch.]*
- *[Image — Players: Final players section sketch.]*
- *[Image — Backup: Final backup section sketch.]*

**[to review: log-in and recovery sketches and the six first-pass section sketches are cut; only resolved versions stay]**

## Testers found the clearest guidance and navigation [to review · was "Testing" / "Testing the Prototype Against Both Competitors"]

Users of varying experience did the same tasks on both competitors and my Figma Make prototype, then told me where they struggled.

*[Image: icons of 6 tasks: create a server, explore it, change version, set up backups, whitelist friends, ban a griefer]* **[to review: could become one line of text]**

> **Visual text (as live):**
> **6 test tasks**
> - Create a server
> - Explore it
> - Change the version
> - Set up automatic backups
> - Whitelist friends
> - Ban a griefer for a week


*[Image: prototype vs. competitors: avoided Aternos's overload, Play.Hosting's bottlenecked access, and both's confusing names]*

> **Visual text (as live):**
> **Prototype vs. competitors**
> - Competitors: Aternos: information overload; Play.Hosting: bottlenecked feature access; Both: confusing feature names
> - Prototype: Clearest guidance; Clearest navigation; World stage valued for checking the seed
> - Between: →


**[to review: the seven first-pass wireframes are cut here; before/after pairs below carry them]**

### Iterating on User and Technical Feedback

*[Image: tester quotes → changes: buttons too far apart → one creation button; biome AND building → both blueprint types; unclear errors → plain-language errors; missed create button → more visible]*

> **Visual text (as live):**
> **Tester feedback → changes**
> - Header: TESTER → CHANGE
> - “Creation buttons were too far apart” → One creation button
> - “What if I want a specific biome AND building?” → Both blueprint types: biomes and custom buildings
> - “I fear moments where I don't understand the server issue” → Plain-language server errors
> - “I almost didn't notice the create server button” → More visible creation and run buttons


*[Image: technical feedback → changes: console can send commands → platform-server messaging; different Google accounts → manual Drive connect; backups → import existing server files]*

> **Visual text (as live):**
> **Technical feedback → changes**
> - Header: TEAM → CHANGE
> - “The console already logs events, so it could send commands too” → Platform-server communication
> - “What if the user uses different Google accounts?” → Manual Google Drive connecting
> - “We could also allow importing existing server files” → Import option in World Setup


**[to review: consider merging these two tables into one]**

- *[Image — Console · error: Console wireframe, error state, first pass. / Console wireframe, error state, second pass.]*
- *[Image — Step 3 · Backup: Server creation step three, first pass. / Server creation step three, second pass.]*

The spawn map’s commercial-use limits were unclear, so I revised the world stage around Chunkbase, a third-party seed preview.

- *[Image — World: World wireframe, first pass. / World wireframe, second pass.]*
- *[Image — Step 2 · World: Server creation step two, first pass. / Server creation step two, second pass.]*

## Software left structured for next semester [to review · was "Scoping Software to the Following Semester"]

I left Software structured but unbuilt, since mod support belongs to next semester, and scoped where it goes next.

*[Image: mod loader map: Forge (heavy mods), NeoForge (modern Forge), Fabric / Quilt (lighter, first on new releases)]* **[to review: could become one line of text]**

> **Visual text (as live):**
> **Mod loaders for next semester**
> - Forge: Heavy mods
> - NeoForge: Modern Forge, recent versions
> - Fabric / Quilt: Lighter, first on new releases


## Takeaways

### Designing Beyond the Current Sprint’s Scope

Designing while building meant re-scoping every sprint; glancing at future sprints let me design without reworking earlier ones.

---

## Recruiter read: weaknesses

**Skim test (30 seconds):** the longest page (about 1,750 words of text plus around 50 images). The outcome is the sponsor's goal plus "in progress," so there is no result yet. A recruiter has to scroll far to reach the strongest material.

1. **The outcome is a goal, not a result.** "The sponsor's Phase 1 goal is…" tells the reader what should happen. Put the current state here (what's built, what you built in the frontend).
2. **It's too long, and the best parts are at the end.** Testing against both competitors, the tester and technical feedback tables, and the frontend button-width finding (316px vs 380px) are the most convincing evidence, and they all come after many sketch filmstrips.
3. **Testing has no scale.** "Testers rated the prototype strongest in guidance and navigation" doesn't say how many testers or how they rated it. A recruiter will ask.
4. **Too much space goes to deferred work.** World imports moved to Phase 2, Software left unbuilt, and the world-modification stage moved to Phase 2. Each is reasonable, but together they make the page feel unfinished.
5. **Names appear without context.** "Hari and Calvin approved it…" doesn't say who they are (sponsor leads? team leads?).
6. **Your title is inconsistent.** The cover says "UX Lead, Frontend" and My Role says "UX designer and frontend developer." Pick one.
7. **Sketch rounds are shown for nearly every section.** First pass and final pass for each of the six sections reads as volume rather than selection.

**Copy to fix:** ".zip and.mcworld" is missing a space. "Combining the creation of server with and without server into one button" is unclear. "Add ability to select either types of blueprint options" is ungrammatical.

**Give more weight to:** condensing 17 competitor features into 6 sections, the head-to-head test against Aternos and Play.Hosting, and the frontend consistency pass. Those three show design judgment, research and engineering awareness at once.
