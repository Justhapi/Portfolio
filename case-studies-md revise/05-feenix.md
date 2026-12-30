<!-- Source: next-site/app/projects/feenix/page.tsx · converted 2026-12-21 · ~1747 words of page text (images shown as [Image: alt text]) -->

# Constructing a Minecraft Server Hosting Platform Applicable To Any Level of Experience

*Feenix Group · 2026–27 · UX Lead, Frontend*

A general user server hosting platform built with features requested by Feenix and refined through an audit of two competitors

> **NDA:** This case study covers sponsor work protected by a non-disclosure agreement, specifically **sponsor-internal requirements, unreleased platform features, and team artifacts are excluded or generalized.**

## Outcome

The sponsor’s Phase 1 goal is **a working platform where users can securely register, create a Minecraft server, have it set up automatically, and manage it through the web app.**

Phase 1 MVP · 2026–27 · in progress

## Problem Statement

Despite Minecraft itself being simple to operate, hosting and managing a server requires considerably more effort that can often overwhelm a beginner.

## Overview

Feenix Group is an international gaming, esports, and youth-culture agency known for its Roblox projects. To take a unique step towards Minecraft, Feenix partnered with Purdue’s Data Mine Corporate Partners to build the foundations of a scalable server hosting platform, with free and premium hosting, over two phases across the academic year.

*[Image: Feenix Group logo]*

Phase 1 · Minimum Viable Product (MVP) Features

- Account Registration

- Server Creation

- Server Maintenance

- Server Backup

All within an accessible dashboard.

→ Phase 2 · Feature Enhancements

- Server Plugins & Modpacks

- Automatic Backup

- Monetary Profit (Premium & Subscriptions)

- Further Discord / Community Integration

*[Image: Project brief board with the platform description and user assumptions on sticky notes.]*

*[Image: Project brief board with the platform description and user assumptions on sticky notes.]*

The project brief, split into what the platform needs to let users do and who we assumed the users were.

### My Role

As UX designer and frontend developer, I designed the information architecture, user flows, and interface while building the frontend, working with the data, backend, and infrastructure teams to balance design against technical (and sometimes legal) constraints.

## Researching

### Auditing Two Competing Hosting Platforms

To learn how Minecraft hosting platforms work, I audited two competitors against the features Feenix requested:

- Aternos

- Play.Hosting

### Mapping Competitor Sign-in and Server Creation Flows

I went through each competitor’s **sign-in, server creation, and server management flows** to learn what a hosting platform needs from a user’s account and server setup.

**[Competitor Sign-in and Server Creation Flows]**

- *[Image — Both platforms' Sign-in: Sign-in screens from Aternos and play.hosting side by side.]*

- *[Image — Aternos dashboard: The Aternos server dashboard.]*

- *[Image — play.hosting dashboard: The play.hosting server dashboard.]*

This surfaced pain points and opportunity gaps, especially around modifying a server’s seed.

### Condensing 17 Competitor Features into 6 Maintenance Sections

**[Competitor Server Maintenance Features]**

**Between Aternos, Play.Hosting, and Feenix’s requests, the maintenance features had to fit into one clear set.** Aternos offered 10 maintenance features and Play.Hosting 7, with partial overlap. I mapped both against Feenix’s requests and condensed them into 6 sections:

- Console: start/stop/restart, live logs, CPU and RAM

- World: properties, seed, and minor settings

- Players: whitelist, bans, operators, and IP bans

- Admin: platform permissions and access

- Backup: world backups, cloud sync, and revision history

- Software: engines (Vanilla, Paper, Forge, Fabric), plugins, and modpacks

- *[Image — Aternos maintenance: Aternos server maintenance screens.]*

- *[Image — Maintenance, both platforms: Server maintenance screens captured across both competitors.]*

## Designing

### From Account Flows to a Six-Section Server Dashboard

**[Account Creation]**

### Designing the Account Flows

**I pitched sign-in options around the accounts gamers already have.** I sketched the account creation page after reviewing competitor and common sign-up flows, landing on three options:

- Google: the account most people already have

- Microsoft: where Minecraft accounts already live

- Discord: where gaming communities already are

Cross-team feedback then added two requirements:

**[Cross-team feedback on the auth flows]**

- “The standard username and password requirement is 4 and 8 characters” → Username and Password Requirements

- “We need to ensure bots are not able to make accounts” → Captcha Implementation for security against bots

- *[Image — First pass: First hand sketch of the create account screen.]*

- *[Image — Final pass: Final create account sketch.]*

**[Log in, recovery and the auth flow]**

Since the dashboard would launch as a standalone platform, I made the login page do double duty: a quick sign-in for returning users and an introduction to Feenix’s features for new visitors.

- *[Image — Log in sketch: Hand sketch of the log in screen.]*

- *[Image — Recovery sketch: Hand sketch of the account recovery screens.]*

I turned the sketches into wireframes using Feenix’s design system.

**[Auth flow wireframes]**

- *[Image — Create account flow: Wireframe of the full create account flow.]*

- *[Image — Recover account flow: Wireframe of the full account recovery flow.]*

- *[Image — Integration of Captcha: Integration of Captcha visible on localhost]*

After I built the frontend, teammates added the Captcha, and a new minimum-age check prompted minor reformatting.

### Simplifying Server Creation into Staged Pages

**[Working out what a server needs]**

I simplified the competitors’ creation stages into Feenix’s flow and added a world modification stage: users could shape the world with a seed or biome and building blueprints, then preview their spawn area on a small map. Hari and Calvin approved it but placed it in Phase 2. Because each stage lived on its own page, we kept the flow and simply set the world stage aside.

- *[Image — Feature inventory: Sticky-note board listing what a server needs: address, privacy, whitelist, admins, blueprint, backup, world seed.]*

- *[Image — Flow sketch: Hand sketch of the server creation flow across its pages.]*

### A Dashboard for Managing Many Servers

**[Sidebar Process]**

**Users needed quick access to maintenance features across multiple servers, so I referenced Discord’s dual tier sidebar.** Maintenance features need to be one click away, and competitors already used side navigation, so I chose a sidebar ordered by expected frequency of use. Its two strips:

- Primary strip: switch between servers you own or admin

- Secondary strip: switch between the selected server’s maintenance features

- *[Image — Side navigation references: Aternos' side navigation next to a command palette from another tool.]*

- *[Image — First pass: First side navigation sketch.]*

- *[Image — Sidebar direction idea: Early navigation idea.]*

- *[Image — Final pass: Final side navigation sketch.]*

I then sketched the 6 maintenance sections, building on competitor patterns like Aternos’s console.

**[Six sections, sketched]**

- *[Image — Console: Console section sketch.]*

- *[Image — World: World section sketch.]*

- *[Image — Players: Players section sketch.]*

- *[Image — Backup: Backup section sketch.]*

- *[Image — Admin: Admin section sketch.]*

- *[Image — Software: Software section sketch.]*

**[Six sections, resolved]**

Team feedback on hierarchy and missing features led to small iterations:

- Handling cases like a server failing to start

- Boxing related elements together

- Icon buttons for actions like per-player permissions

- *[Image — Console: Final console section sketch.]*

- *[Image — World: Final world section sketch.]*

- *[Image — Players: Final players section sketch.]*

- *[Image — Backup: Final backup section sketch.]*

## Testing

### Testing the Prototype Against Both Competitors

**[Section wireframes]**

I built an interactive prototype in Figma Make and had users with varying hosting experience complete the same tasks on both competitors and the prototype:

- Create a server with given settings

- Explore it before inviting others

- Change the server’s version

- Set up automatic backups

- Add friends to the whitelist

- Ban a griefer for a week

After each session, I asked where they struggled and what would have helped.

- *[Image — Create your first server: The empty state before any server exists, with a single Create server action.]*

- *[Image — 1 · General: Server creation step one, general settings.]*

- *[Image — 2 · World setup: Server creation step two, first pass.]*

- *[Image — 3 · Backup settings: Server creation step three, first pass.]*

### Testers Found the Clearest Guidance and Navigation

**[Section wireframes]**

Testers rated the prototype strongest in guidance and navigation. It avoided Aternos’s information overload, Play.Hosting’s bottlenecked feature access, and both platforms’ confusing feature names. They also valued the world modification stage for tailoring their world and checking the seed up front.

- *[Image — Console: Console wireframe, first pass.]*

- *[Image — Console · error: Console wireframe, error state, first pass.]*

- *[Image — World: World wireframe, first pass.]*

- *[Image — Players: Players wireframe.]*

- *[Image — Backup: Backup wireframe.]*

- *[Image — Admin: Admin wireframe.]*

- *[Image — Software: Software wireframe.]*

### Iterating on User and Technical Feedback

Tester feedback was mostly about layout and placement:

**[Tester feedback and the iterations it prompted]**

- “Creation buttons were too far apart” → Combining the creation of server with and without server into one button

- “What if I were to want to add a specific biome AND building?” → Add ability to select either types of blueprint options (Biomes and Custom Buildings)

- “I fear for moments where I don't understand the server issue” → Simplify technical terms of server running errors

- “I almost didn't notice the create server button” → Improve visibility of general server creation and server running

Calvin, Hari, and teammates on other teams also reviewed the prototype for technical concerns:

**[Technical feedback from the team and the iterations it prompted]**

- “The console already logs events, so it could send commands and messages too” → Add platform-server communication

- “What if the user were to use different google accounts for account and backup connections?” → Include manual Google Drive connecting

- “Considering how backup is saved, we could also allow for importing of existing server files” → Implement import files option in World Setup stage

**[What changed after testing — first pass beside second]**

- *[Image — Console · error: Console wireframe, error state, first pass. / Console wireframe, error state, second pass.]*

- *[Image — Step 3 · Backup: Server creation step three, first pass. / Server creation step three, second pass.]*

The biggest technical concern was the spawn map, since its commercial-use limits were unclear. I researched third-party seed preview tools, found Chunkbase, and revised the world feature and world setup stage around it.

- *[Image — World: World wireframe, first pass. / World wireframe, second pass.]*

- *[Image — Step 2 · World: Server creation step two, first pass. / Server creation step two, second pass.]*

### Deferring World Imports After Sponsor Review

**[World setup by phase]**

After reviewing the world setup stage, Feenix advised not to rush importing previously played worlds (.zip and.mcworld). Securing file uploads is feasible, but it needs to be properly implemented and tested in a shared hosting environment, which the remaining development timeline couldn’t cover. As a result, I split world setup into two versions:

- Phase 1: world generation through seeds only

- Phase 2: world imports at minimum, plus custom buildings like Aternos and default biome and biome-combination seeds if Feenix wants them

- *[Image — Phase 1 · Seeds only: World setup for Phase 1: world configuration and a list of world blueprints, with no import option.]*

- *[Image — Phase 2 · Imports & custom builds: World setup for Phase 2: an import option, biome and custom build tabs, and a selected-blueprint summary.]*

### Making Server Settings Quicker to Scan

**[Settings, before and after]**

I also reworked the prototype’s settings so they’re quicker to scan and easier for newer users to understand:

- Server software: a plain dropdown became cards stating what each option is best for and its limits, with plugin software moved up to encourage plugins (which could help with premium payment)

- Release versions: tagged by what each update adds (biomes, structures, mobs, items) instead of relying on official Minecraft visuals, which are a no-go zone

- Server logs: a history of previous sessions became a single run log, following the infrastructure team’s plan to delete previous logs

- *[Image — Server software: Server software as a plain dropdown of Vanilla, Paper, Fabric and Forge. / Server software as cards, each stating what it is best for and its limits.]*

- *[Image — Release version: Java version picker listing releases by name. / Release version picker with each release tagged by biome, structure, mob and item changes.]*

- *[Image — Server log: Previous server sessions, listing several past logs. / A single server run log.]*

### Making the Six Sections Agree With Each Other

With each section drawn on its own, the next pass was the seams between them. The server icon and message had only existed in the creation flow, so I moved them into World settings for post-creation modification. Player list, Admin, Backup and the live console were then reformatted against each other — Admin following Player list specifically, and all of them following the same placement of main action buttons as the rest of the pages.

Working in the frontend surfaced the part a static mockup hides: the same button changed size depending on which column held it, 316px in one rail and 380px in another. An action that resizes when you switch sections reads as a different control, so every main action now renders at one width and centres in whatever holds it, with the way back stacked under the way forward rather than beside it. Field headers got the same treatment — they had been set at the same weight as the body text sitting next to them, so a label and a link looked alike.

### Scoping Software to the Following Semester

Software was the one section I chose not to finish. Mod and plugin support is more in theme for next semester, and designing it properly meant answering questions the project hadn’t reached yet, so I left the platform and modification areas structured but unbuilt rather than guessing at them.

What I did scope was where it goes next: expanding software and modification options independently, with the mod loaders worth supporting already identified — Forge for heavy mods, NeoForge for modern Forge and recent versions, and Fabric or Quilt as the lighter option that is typically first to support a new Minecraft release. play.hosting has a studio that made a minigame pack, which is the kind of expansion this would open up.

## Takeaways

### Designing Beyond the Current Sprint’s Scope

Designing while also building the frontend meant constantly re-scoping my sprints. When the team’s first sprint was accounts and login, I designed only those flows, but I found I could design more effectively by briefly looking at other parts of the project, accounting for future sprints without circling back to rework earlier ones.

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
