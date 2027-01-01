<!-- Source: next-site/app/projects/feenix/page.tsx · converted 2026-12-21 · revised 2027-01-01: text cut, visuals noted -->

# Constructing a Minecraft Server Hosting Platform Applicable To Any Level of Experience

*Feenix Group · 2026–27 · UX Lead, Frontend*

A general user server hosting platform built with features requested by Feenix and refined through an audit of two competitors

> **NDA:** This case study covers sponsor work protected by a non-disclosure agreement, specifically **sponsor-internal requirements, unreleased platform features, and team artifacts are excluded or generalized.**

## Outcome

The sponsor’s Phase 1 goal is **a working platform where users can securely register, create a Minecraft server, have it set up automatically, and manage it through the web app.**

Phase 1 MVP · 2026–27 · in progress

## Problem Statement

Minecraft is simple to play, but hosting and managing a server can overwhelm a beginner.

*[Image: playing Minecraft (simple) vs. hosting a server (many steps)]*

## Overview

Feenix Group, an international gaming and youth-culture agency known for Roblox projects, partnered with Purdue’s Data Mine to build a scalable Minecraft hosting platform with free and premium hosting, over two phases.

*[Image: Feenix Group logo]*

*[Image: Phase 1 MVP (registration, server creation, maintenance, backup, in one accessible dashboard) → Phase 2 (plugins & modpacks, automatic backup, premium & subscriptions, further Discord integration)]*

*[Image: Project brief board with the platform description and user assumptions on sticky notes.]*

### My Role

As UX designer and frontend developer, I designed the information architecture, flows, and interface, and built the frontend with the data, backend, and infrastructure teams.

*[Image: me (UX + frontend) connected to data, backend, and infrastructure teams]*

## Researching

### Auditing Two Competing Hosting Platforms

*[Image: "What does a hosting platform need from a user's account and server setup?"]*

I audited Aternos and Play.Hosting’s sign-in, creation, and management flows against Feenix’s requests. Modifying a server’s seed stood out as a gap.

- *[Image — Both platforms' Sign-in: Sign-in screens from Aternos and play.hosting side by side.]*

- *[Image — Aternos dashboard: The Aternos server dashboard.]*

- *[Image — play.hosting dashboard: The play.hosting server dashboard.]*

### Condensing 17 Competitor Features into 6 Maintenance Sections

*[Image: 10 Aternos + 7 Play.Hosting features + Feenix requests → 6 sections: Console, World, Players, Admin, Backup, Software]*

- *[Image — Aternos maintenance: Aternos server maintenance screens.]*

- *[Image — Maintenance, both platforms: Server maintenance screens captured across both competitors.]*

## Designing

### Designing the Account Flows

I pitched sign-in around accounts gamers already have.

*[Image: icons of 3 sign-in options: Google (most common), Microsoft (Minecraft accounts), Discord (gaming communities)]*

*[Image: cross-team feedback → change: "4 and 8 character minimums" → username/password rules; "stop bots" → Captcha]*

- *[Image — First pass: First hand sketch of the create account screen.]*

- *[Image — Final pass: Final create account sketch.]*

The login page doubles as a quick sign-in and an introduction for new visitors.

- *[Image — Log in sketch: Hand sketch of the log in screen.]*

- *[Image — Recovery sketch: Hand sketch of the account recovery screens.]*

Sketches became wireframes in Feenix’s design system.

- *[Image — Create account flow: Wireframe of the full create account flow.]*

- *[Image — Recover account flow: Wireframe of the full account recovery flow.]*

- *[Image — Integration of Captcha: Integration of Captcha visible on localhost]*

After I built the frontend, teammates added Captcha and a minimum-age check.

### Simplifying Server Creation into Staged Pages

I condensed competitors’ creation stages and added a world stage (seed or biome, blueprints, spawn preview). Approved, but moved to Phase 2; staged pages let us set it aside.

*[Image: creation stages flow: General → World setup (Phase 2) → Backup]*

- *[Image — Feature inventory: Sticky-note board listing what a server needs: address, privacy, whitelist, admins, blueprint, backup, world seed.]*

- *[Image — Flow sketch: Hand sketch of the server creation flow across its pages.]*

### A Dashboard for Managing Many Servers

I referenced Discord’s two-tier sidebar so maintenance features stay one click away across servers.

*[Image: two-strip sidebar diagram: primary strip = servers you own/admin, secondary strip = the selected server's sections, ordered by use]*

- *[Image — Side navigation references: Aternos' side navigation next to a command palette from another tool.]*

- *[Image — First pass: First side navigation sketch.]*

- *[Image — Sidebar direction idea: Early navigation idea.]*

- *[Image — Final pass: Final side navigation sketch.]*

**Six sections, sketched**

- *[Image — Console: Console section sketch.]*

- *[Image — World: World section sketch.]*

- *[Image — Players: Players section sketch.]*

- *[Image — Backup: Backup section sketch.]*

- *[Image — Admin: Admin section sketch.]*

- *[Image — Software: Software section sketch.]*

**Six sections, resolved** (team feedback: failure states, grouped elements, icon buttons)

- *[Image — Console: Final console section sketch.]*

- *[Image — World: Final world section sketch.]*

- *[Image — Players: Final players section sketch.]*

- *[Image — Backup: Final backup section sketch.]*

## Testing

### Testing the Prototype Against Both Competitors

Users of varying experience did the same tasks on both competitors and my Figma Make prototype, then told me where they struggled.

*[Image: icons of 6 tasks: create a server, explore it, change version, set up backups, whitelist friends, ban a griefer]*

- *[Image — Create your first server: The empty state before any server exists, with a single Create server action.]*

- *[Image — 1 · General: Server creation step one, general settings.]*

- *[Image — 2 · World setup: Server creation step two, first pass.]*

- *[Image — 3 · Backup settings: Server creation step three, first pass.]*

### Testers Found the Clearest Guidance and Navigation

*[Image: prototype vs. competitors: avoided Aternos's overload, Play.Hosting's bottlenecked access, and both's confusing names]*

- *[Image — Console: Console wireframe, first pass.]*

- *[Image — Console · error: Console wireframe, error state, first pass.]*

- *[Image — World: World wireframe, first pass.]*

- *[Image — Players: Players wireframe.]*

- *[Image — Backup: Backup wireframe.]*

- *[Image — Admin: Admin wireframe.]*

- *[Image — Software: Software wireframe.]*

### Iterating on User and Technical Feedback

*[Image: tester quotes → changes: buttons too far apart → one creation button; biome AND building → both blueprint types; unclear errors → plain-language errors; missed create button → more visible]*

*[Image: technical feedback → changes: console can send commands → platform-server messaging; different Google accounts → manual Drive connect; backups → import existing server files]*

- *[Image — Console · error: Console wireframe, error state, first pass. / Console wireframe, error state, second pass.]*

- *[Image — Step 3 · Backup: Server creation step three, first pass. / Server creation step three, second pass.]*

The spawn map’s commercial-use limits were unclear, so I revised the world stage around Chunkbase, a third-party seed preview.

- *[Image — World: World wireframe, first pass. / World wireframe, second pass.]*

- *[Image — Step 2 · World: Server creation step two, first pass. / Server creation step two, second pass.]*

### Deferring World Imports After Sponsor Review

Feenix advised not to rush world imports (.zip, .mcworld): secure uploads need testing the timeline couldn’t cover.

*[Image: world setup by phase: Phase 1 = seeds only → Phase 2 = imports, custom buildings, biome seeds]*

- *[Image — Phase 1 · Seeds only: World setup for Phase 1: world configuration and a list of world blueprints, with no import option.]*

- *[Image — Phase 2 · Imports & custom builds: World setup for Phase 2: an import option, biome and custom build tabs, and a selected-blueprint summary.]*

### Making Server Settings Quicker to Scan

- *[Image — Server software: Server software as a plain dropdown of Vanilla, Paper, Fabric and Forge. / Server software as cards, each stating what it is best for and its limits.]*

- *[Image — Release version: Java version picker listing releases by name. / Release version picker with each release tagged by biome, structure, mob and item changes.]*

- *[Image — Server log: Previous server sessions, listing several past logs. / A single server run log.]*

Software became cards with best-for and limits (plugins first, for premium), versions got tags for what each adds (no official Minecraft visuals), and logs became one run log per the infrastructure plan.

### Making the Six Sections Agree With Each Other

I moved the server icon and message into World settings and aligned Players, Admin, Backup, and Console to the same main-action placement.

*[Image: before: same button at 316px and 380px in different rails → after: one width, centred, back stacked under forward]*

Building the frontend showed what mockups hide: one button rendered at two widths. Main actions now share one width, and field headers no longer match body text weight.

### Scoping Software to the Following Semester

I left Software structured but unbuilt, since mod support belongs to next semester, and scoped where it goes next.

*[Image: mod loader map: Forge (heavy mods), NeoForge (modern Forge), Fabric / Quilt (lighter, first on new releases)]*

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
