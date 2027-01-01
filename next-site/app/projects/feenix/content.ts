/* Case study content — generated from case-studies-md revise/05-feenix.md. Do not hand-edit; regenerate. */
import i0 from "./images/Server_Creation_New.png";
import i1 from "./images/World_Setup_Phase_1.png";
import i2 from "./images/Server_Software_Modal.png";
import i3 from "./images/v2/icons/aternos.png";
import i4 from "./images/v2/icons/playhosting.png";
import i5 from "./images/v2/icons/feenix.png";
import i6 from "./images/Competitor_Sign_In.png";
import i7 from "./images/Competitor_Server_Maintenance.png";
import i8 from "./images/v2/icons/google.png";
import i9 from "./images/v2/icons/microsoft.png";
import i10 from "./images/v2/icons/discord.png";
import i11 from "./images/v2/fe-map1.webp";
import i12 from "./images/v2/fe-create.webp";
import i13 from "./images/Sidebar_Sketch.png";
import i14 from "./images/Sidebar_Sketch_Final.png";
import i15 from "./images/World_Setup_Phase_2.png";
import i16 from "./images/Version_Picker_Initial.png";
import i17 from "./images/Version_Picker_Final.png";
import i18 from "./images/Server_Log_Initial.png";
import i19 from "./images/Server_Log_Final.png";
import i20 from "./images/Create_Account_Sketch.png";
import i21 from "./images/Create_Account_Sketch_Final.png";
import i22 from "./images/Create_Account_Flow_Wireframe.png";
import i23 from "./images/Recover_Account_Flow_Wireframe.png";
import i24 from "./images/Captcha_Integration.png";
import i25 from "./images/Console_Sketch_Final.png";
import i26 from "./images/World_Sketch_Final.png";
import i27 from "./images/Players_Sketch_Final.png";
import i28 from "./images/Backup_Sketch_Final.png";
import i29 from "./images/Server_Console_Wireframe_Error_Initial.png";
import i30 from "./images/Server_Console_Wireframe_Error_Final.png";
import i31 from "./images/Server_Creation_Step_3_Initial.png";
import i32 from "./images/Server_Creation_Step_3_Final.png";
import i33 from "./images/Server_World_Wireframe_Initial.png";
import i34 from "./images/Server_World_Wireframe_Final.png";
import i35 from "./images/Server_Creation_Step_2_Initial.png";
import i36 from "./images/Server_Creation_Step_2_Final.png";

const data = {
 "slug": "feenix",
 "title": "Constructing a Minecraft Server Hosting Platform Applicable To Any Level of Experience",
 "meta": "Feenix Group · 2026–27 · UX Lead, Frontend",
 "sub": "A general user server hosting platform built with features requested by Feenix and refined through an audit of two competitors",
 "nda": "This case study covers sponsor work protected by a non-disclosure agreement, specifically <strong>sponsor-internal requirements, unreleased platform features, and team artifacts are excluded or generalized.</strong>",
 "cover": null,
 "blocks": [
  {
   "t": "h2",
   "h": "A Phase 1 platform to register, create and manage a Minecraft server",
   "id": "a-phase-1-platform-to-register-create-an",
   "nav": "Outcome"
  },
  {
   "t": "img",
   "note": "The sponsor’s Phase 1 goal is a working platform where users can securely register, create a Minecraft server, have it set up automatically, and manage it through the web app. Phase 1 MVP · 2026–27 · in progress 17 competitor features → 6 maintenance sections · 2 competitors audited · 6 test tasks",
   "kind": "viz",
   "viz": {
    "kind": "impact",
    "status": "Phase 1 MVP · 2026–27 · in progress",
    "outcome": "A working platform where users can securely register, create a Minecraft server, and manage it through the web app.",
    "stats": [
     [
      "17 → 6",
      "competitor features to maintenance sections"
     ],
     [
      "2",
      "competitors audited"
     ],
     [
      "6",
      "test tasks"
     ]
    ]
   }
  },
  {
   "t": "h3",
   "h": "Where the design landed"
  },
  {
   "t": "row",
   "items": [
    {
     "t": "img",
     "note": "— Create your first server: The empty state before any server exists, with a single Create server action.",
     "kind": "site",
     "src": [
      i0
     ],
     "alt": [
      "The empty state before any server exists, with a single Create server action."
     ],
     "cap": "Create your first server"
    },
    {
     "t": "img",
     "note": "— Phase 1 · Seeds only: World setup for Phase 1: world configuration and a list of world blueprints, with no import option.",
     "kind": "site",
     "src": [
      i1
     ],
     "alt": [
      "World setup for Phase 1: world configuration and a list of world blueprints, with no import option."
     ],
     "cap": "Phase 1 · Seeds only"
    },
    {
     "t": "img",
     "note": "— Server software: Server software as cards, each stating what it is best for and its limits.",
     "kind": "site",
     "src": [
      i2
     ],
     "alt": [
      "Server software as cards, each stating what it is best for and its limits."
     ],
     "cap": "Server software"
    }
   ]
  },
  {
   "t": "h2",
   "h": "Minecraft is simple to play, but hosting a server can overwhelm a beginner",
   "id": "minecraft-is-simple-to-play-but-hosting-",
   "nav": "Problem Statement"
  },
  {
   "t": "p",
   "h": "Minecraft is simple to play, but hosting and managing a server can overwhelm a beginner."
  },
  {
   "t": "img",
   "note": "playing Minecraft (simple) vs. hosting a server (many steps)",
   "kind": "viz",
   "viz": {
    "kind": "compare",
    "title": "Playing vs. hosting",
    "mid": "vs",
    "left": {
     "title": "Playing Minecraft",
     "icon": "check",
     "items": [
      "Simple to operate"
     ]
    },
    "right": {
     "title": "Hosting a server",
     "icon": "server",
     "items": [
      "Setup, settings, players, backups",
      "Can overwhelm a beginner"
     ]
    }
   }
  },
  {
   "t": "p",
   "h": "Feenix Group, an international gaming and youth-culture agency known for Roblox projects, partnered with Purdue’s Data Mine to build a scalable Minecraft hosting platform with free and premium hosting, over two phases."
  },
  {
   "t": "img",
   "note": "Phase 1 MVP (registration, server creation, maintenance, backup, in one accessible dashboard) → Phase 2 (plugins & modpacks, automatic backup, premium & subscriptions, further Discord integration)",
   "kind": "viz",
   "viz": {
    "kind": "flow",
    "title": "Two phases",
    "cols": [
     {
      "label": "Phase 1 MVP · one accessible dashboard",
      "items": [
       "Registration",
       "Server creation",
       "Maintenance",
       "Backup"
      ]
     },
     {
      "label": "Phase 2",
      "items": [
       "Plugins & modpacks",
       "Automatic backup",
       "Premium & subscriptions",
       "Further Discord integration"
      ]
     }
    ]
   }
  },
  {
   "t": "p",
   "h": "<strong>My role:</strong> As UX designer and frontend developer, I designed the information architecture, flows, and interface, and built the frontend with the data, backend, and infrastructure teams."
  },
  {
   "t": "h2",
   "h": "Two competitors' 17 features condensed into 6 sections",
   "id": "two-competitors-17-features-condensed-in",
   "nav": "Researching"
  },
  {
   "t": "p",
   "h": "I audited Aternos and Play.Hosting’s sign-in, creation, and management flows against Feenix’s requests. Modifying a server’s seed stood out as a gap."
  },
  {
   "t": "img",
   "note": "Competitor audit: \"What does a hosting platform need from a user's account and server setup?\" → sign-in, creation and management flows · gap: modifying a server's seed · 17 features → 6 sections",
   "kind": "viz",
   "viz": {
    "kind": "finding",
    "q": "What does a hosting platform need from a user's account and server setup?",
    "board": null,
    "blurred": false,
    "items": [
     [
      "Sign-in, creation and management flows",
      "Aternos and Play.Hosting, audited against Feenix's requests"
     ],
     [
      "Gap: modifying a server's seed",
      ""
     ],
     [
      "17 competitor features → 6 maintenance sections",
      "Console · World · Players · Admin · Backup · Software"
     ]
    ]
   }
  },
  {
   "t": "img",
   "note": "10 Aternos + 7 Play.Hosting features + Feenix requests → 6 sections: Console, World, Players, Admin, Backup, Software",
   "kind": "viz",
   "viz": {
    "kind": "flow",
    "title": "17 competitor features → 6 maintenance sections",
    "cols": [
     {
      "items": [
       {
        "t": "Aternos, 10 features",
        "logo": i3
       },
       {
        "t": "Play.Hosting, 7 features",
        "logo": i4
       },
       {
        "t": "Feenix requests",
        "logo": i5
       }
      ]
     },
     {
      "items": [
       "Mapped and condensed"
      ]
     },
     {
      "items": [
       "Console",
       "World",
       "Players",
       "Admin",
       "Backup",
       "Software"
      ]
     }
    ]
   }
  },
  {
   "t": "row",
   "items": [
    {
     "t": "img",
     "note": "— Both platforms' Sign-in: Sign-in screens from Aternos and play.hosting side by side.",
     "kind": "site",
     "src": [
      i6
     ],
     "alt": [
      "Sign-in screens from Aternos and play.hosting side by side."
     ],
     "cap": "Both platforms' Sign-in"
    },
    {
     "t": "img",
     "note": "— Maintenance, both platforms: Server maintenance screens captured across both competitors.",
     "kind": "site",
     "src": [
      i7
     ],
     "alt": [
      "Server maintenance screens captured across both competitors."
     ],
     "cap": "Maintenance, both platforms"
    }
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
   "h": "Sign-in built on accounts gamers already have"
  },
  {
   "t": "p",
   "h": "I pitched sign-in around accounts gamers already have."
  },
  {
   "t": "img",
   "note": "icons of 3 sign-in options: Google (most common), Microsoft (Minecraft accounts), Discord (gaming communities)",
   "kind": "viz",
   "viz": {
    "kind": "icons",
    "title": "Sign-in options",
    "items": [
     {
      "icon": "globe",
      "label": "Google",
      "sub": "The account most people have",
      "logo": i8
     },
     {
      "icon": "grid",
      "label": "Microsoft",
      "sub": "Where Minecraft accounts live",
      "logo": i9
     },
     {
      "icon": "chat",
      "label": "Discord",
      "sub": "Where gaming communities are",
      "logo": i10
     }
    ]
   }
  },
  {
   "t": "img",
   "note": "cross-team feedback → change: \"4 and 8 character minimums\" → username/password rules; \"stop bots\" → Captcha",
   "kind": "viz",
   "viz": {
    "kind": "rows",
    "title": "Cross-team auth feedback",
    "head": [
     "FEEDBACK",
     "CHANGE"
    ],
    "items": [
     {
      "to": "Username and password requirements",
      "from": "“The standard username and password requirement is 4 and 8 characters”"
     },
     {
      "to": "Captcha against bots",
      "from": "“We need to ensure bots are not able to make accounts”"
     }
    ]
   }
  },
  {
   "t": "h3",
   "h": "Staged creation pages let the world stage wait for Phase 2"
  },
  {
   "t": "p",
   "h": "I condensed competitors’ creation stages and added a world stage (seed or biome, blueprints, spawn preview). Approved, but moved to Phase 2; staged pages let us set it aside."
  },
  {
   "t": "img",
   "note": "Server creation: General → World setup (Phase 2) → Backup, with the feature inventory and flow sketch board",
   "kind": "viz",
   "viz": {
    "kind": "creation",
    "q": "Server creation in staged pages",
    "cols": [
     {
      "items": [
       {
        "t": "Aternos",
        "logo": i3,
        "list": [
         "Minecraft edition",
         "Server name + message",
         "Blueprint",
         "Backup"
        ]
       },
       {
        "t": "Play.hosting",
        "logo": i4,
        "list": [
         "Where to connect the server",
         "Server privacy",
         "Whitelist (optional)",
         "Admins (optional)",
         "Sub-domain invitation"
        ]
       }
      ]
     },
     {
      "items": [
       {
        "t": "Feenix",
        "logo": i5,
        "list": [
         "Server name + message",
         "Checker for the most recent Minecraft versions",
         "Backup location",
         "Whitelist / ban list / admin access, maybe after the server is created"
        ],
        "note": "Not included: Bedrock / mobile, since the main focus is vanilla"
       }
      ]
     }
    ],
    "idea": {
     "title": "Idea: world seeds",
     "text": "A user might want to select or tailor the world seed, add their own, and view the spawn point.",
     "pic": i11
    },
    "stages": [
     [
      "General",
      ""
     ],
     [
      "World setup",
      "Seed or biome, blueprints, spawn preview · moved to Phase 2"
     ],
     [
      "Backup",
      ""
     ]
    ],
    "board": "fe-create"
   },
   "img": i12
  },
  {
   "t": "h3",
   "h": "A two-tier sidebar keeps every section one click away"
  },
  {
   "t": "p",
   "h": "I referenced Discord’s two-tier sidebar so maintenance features stay one click away across servers."
  },
  {
   "t": "img",
   "note": "two-strip sidebar diagram: primary strip = servers you own/admin, secondary strip = the selected server's sections, ordered by use",
   "kind": "viz",
   "viz": {
    "kind": "flow",
    "title": "Two strips, one click",
    "cols": [
     {
      "label": "Primary strip",
      "items": [
       "Servers you own or admin"
      ]
     },
     {
      "label": "Secondary strip",
      "items": [
       "The selected server's sections, ordered by use: Console · World · Players · Admin · Backup · Software"
      ]
     }
    ]
   }
  },
  {
   "t": "row",
   "items": [
    {
     "t": "img",
     "note": "— First pass: First side navigation sketch.",
     "kind": "site",
     "src": [
      i13
     ],
     "alt": [
      "First side navigation sketch."
     ],
     "cap": "First pass"
    },
    {
     "t": "img",
     "note": "— Final pass: Final side navigation sketch.",
     "kind": "site",
     "src": [
      i14
     ],
     "alt": [
      "Final side navigation sketch."
     ],
     "cap": "Final pass"
    }
   ]
  },
  {
   "t": "h3",
   "h": "World imports deferred after sponsor review"
  },
  {
   "t": "p",
   "h": "Feenix advised not to rush world imports (.zip, .mcworld): secure uploads need testing the timeline couldn’t cover."
  },
  {
   "t": "img",
   "note": "decision: Phase 1 seeds only (chosen) vs. Phase 2 imports & custom builds (deferred) + why",
   "kind": "viz",
   "viz": {
    "kind": "decision",
    "q": "Should world imports ship in Phase 1?",
    "opts": [
     {
      "t": "Phase 1: seeds only",
      "l": [
       "World configuration + blueprint list"
      ],
      "tag": "Chosen",
      "on": true
     },
     {
      "t": "Phase 2: imports & custom builds",
      "l": [
       ".zip / .mcworld imports, biome and custom build tabs"
      ],
      "tag": "Deferred"
     }
    ]
   }
  },
  {
   "t": "row",
   "items": [
    {
     "t": "img",
     "note": "— Phase 2 · Imports & custom builds: World setup for Phase 2: an import option, biome and custom build tabs, and a selected-blueprint summary.",
     "kind": "site",
     "src": [
      i15
     ],
     "alt": [
      "World setup for Phase 2: an import option, biome and custom build tabs, and a selected-blueprint summary."
     ],
     "cap": "Phase 2 · Imports & custom builds"
    }
   ]
  },
  {
   "t": "h3",
   "h": "Server settings made quicker to scan"
  },
  {
   "t": "p",
   "h": "Software became cards with best-for and limits (plugins first, for premium), versions got tags for what each adds (no official Minecraft visuals), and logs became one run log per the infrastructure plan."
  },
  {
   "t": "img",
   "note": "decision: plain dropdown (before) → cards with best-for and limits (after)",
   "kind": "viz",
   "viz": {
    "kind": "decision",
    "q": "Making server settings quicker to scan",
    "seq": true,
    "opts": [
     {
      "t": "Plain dropdown",
      "l": [
       "Vanilla, Paper, Fabric, Forge"
      ],
      "tag": "Before"
     },
     {
      "t": "Cards",
      "l": [
       "Each states what it is best for and its limits"
      ],
      "tag": "After",
      "on": true
     }
    ]
   }
  },
  {
   "t": "row",
   "items": [
    {
     "t": "img",
     "note": "— Release version: Java version picker listing releases by name. / Release version picker with each release tagged by biome, structure, mob and item changes.",
     "kind": "site",
     "src": [
      i16,
      i17
     ],
     "alt": [
      "Java version picker listing releases by name.",
      "Release version picker with each release tagged by biome, structure, mob and item changes."
     ],
     "cap": "Release version"
    },
    {
     "t": "img",
     "note": "— Server log: Previous server sessions, listing several past logs. / A single server run log.",
     "kind": "site",
     "src": [
      i18,
      i19
     ],
     "alt": [
      "Previous server sessions, listing several past logs.",
      "A single server run log."
     ],
     "cap": "Server log"
    }
   ]
  },
  {
   "t": "h3",
   "h": "Main actions share one width across all six sections"
  },
  {
   "t": "p",
   "h": "I moved the server icon and message into World settings and aligned Players, Admin, Backup, and Console to the same main-action placement."
  },
  {
   "t": "p",
   "h": "Building the frontend showed what mockups hide: one button rendered at two widths. Main actions now share one width, and field headers no longer match body text weight."
  },
  {
   "t": "img",
   "note": "before: same button at 316px and 380px in different rails → after: one width, centred, back stacked under forward",
   "kind": "viz",
   "viz": {
    "kind": "compare",
    "title": "One button width",
    "mid": "→",
    "left": {
     "title": "Before",
     "icon": "alert",
     "items": [
      "Same button at 316px in one rail",
      "and 380px in another",
      "Back and forward side by side"
     ]
    },
    "right": {
     "title": "After",
     "icon": "check",
     "items": [
      "One width, centred in any rail",
      "Back stacked under forward",
      "Field headers no longer match body weight"
     ]
    }
   }
  },
  {
   "t": "h2",
   "h": "Sketches to wireframes in Feenix's design system",
   "id": "sketches-to-wireframes-in-feenix-s-desig",
   "nav": "Sketches to wireframes in Fe"
  },
  {
   "t": "row",
   "items": [
    {
     "t": "img",
     "note": "— First pass: First hand sketch of the create account screen.",
     "kind": "site",
     "src": [
      i20
     ],
     "alt": [
      "First hand sketch of the create account screen."
     ],
     "cap": "First pass"
    },
    {
     "t": "img",
     "note": "— Final pass: Final create account sketch.",
     "kind": "site",
     "src": [
      i21
     ],
     "alt": [
      "Final create account sketch."
     ],
     "cap": "Final pass"
    }
   ]
  },
  {
   "t": "p",
   "h": "The login page doubles as a quick sign-in and an introduction for new visitors."
  },
  {
   "t": "p",
   "h": "Sketches became wireframes in Feenix’s design system."
  },
  {
   "t": "row",
   "items": [
    {
     "t": "img",
     "note": "— Create account flow: Wireframe of the full create account flow.",
     "kind": "site",
     "src": [
      i22
     ],
     "alt": [
      "Wireframe of the full create account flow."
     ],
     "cap": "Create account flow"
    },
    {
     "t": "img",
     "note": "— Recover account flow: Wireframe of the full account recovery flow.",
     "kind": "site",
     "src": [
      i23
     ],
     "alt": [
      "Wireframe of the full account recovery flow."
     ],
     "cap": "Recover account flow"
    },
    {
     "t": "img",
     "note": "— Integration of Captcha: Integration of Captcha visible on localhost",
     "kind": "site",
     "src": [
      i24
     ],
     "alt": [
      "Integration of Captcha visible on localhost"
     ],
     "cap": "Integration of Captcha"
    }
   ]
  },
  {
   "t": "p",
   "h": "After I built the frontend, teammates added Captcha and a minimum-age check."
  },
  {
   "t": "p",
   "h": "<strong>Six sections, resolved</strong> (team feedback: failure states, grouped elements, icon buttons)"
  },
  {
   "t": "row",
   "items": [
    {
     "t": "img",
     "note": "— Console: Final console section sketch.",
     "kind": "site",
     "src": [
      i25
     ],
     "alt": [
      "Final console section sketch."
     ],
     "cap": "Console"
    },
    {
     "t": "img",
     "note": "— World: Final world section sketch.",
     "kind": "site",
     "src": [
      i26
     ],
     "alt": [
      "Final world section sketch."
     ],
     "cap": "World"
    },
    {
     "t": "img",
     "note": "— Players: Final players section sketch.",
     "kind": "site",
     "src": [
      i27
     ],
     "alt": [
      "Final players section sketch."
     ],
     "cap": "Players"
    },
    {
     "t": "img",
     "note": "— Backup: Final backup section sketch.",
     "kind": "site",
     "src": [
      i28
     ],
     "alt": [
      "Final backup section sketch."
     ],
     "cap": "Backup"
    }
   ]
  },
  {
   "t": "h2",
   "h": "Testers found the clearest guidance and navigation",
   "id": "testers-found-the-clearest-guidance-and-",
   "nav": "Testing"
  },
  {
   "t": "p",
   "h": "Users of varying experience did the same tasks on both competitors and my Figma Make prototype, then told me where they struggled."
  },
  {
   "t": "img",
   "note": "icons of 6 tasks: create a server, explore it, change version, set up backups, whitelist friends, ban a griefer",
   "kind": "viz",
   "viz": {
    "kind": "icons",
    "title": "6 test tasks",
    "items": [
     {
      "icon": "server",
      "label": "Create a server"
     },
     {
      "icon": "eye",
      "label": "Explore it"
     },
     {
      "icon": "arrows",
      "label": "Change the version"
     },
     {
      "icon": "backup",
      "label": "Set up automatic backups"
     },
     {
      "icon": "users",
      "label": "Whitelist friends"
     },
     {
      "icon": "ban",
      "label": "Ban a griefer for a week"
     }
    ]
   }
  },
  {
   "t": "img",
   "note": "prototype vs. competitors: avoided Aternos's overload, Play.Hosting's bottlenecked access, and both's confusing names",
   "kind": "viz",
   "viz": {
    "kind": "compare",
    "title": "Prototype vs. competitors",
    "mid": "→",
    "left": {
     "title": "Competitors",
     "icon": "alert",
     "items": [
      "Aternos: information overload",
      "Play.Hosting: bottlenecked feature access",
      "Both: confusing feature names"
     ]
    },
    "right": {
     "title": "Prototype",
     "icon": "check",
     "items": [
      "Clearest guidance",
      "Clearest navigation",
      "World stage valued for checking the seed"
     ]
    }
   }
  },
  {
   "t": "h3",
   "h": "Iterating on User and Technical Feedback"
  },
  {
   "t": "img",
   "note": "tester quotes → changes: buttons too far apart → one creation button; biome AND building → both blueprint types; unclear errors → plain-language errors; missed create button → more visible",
   "kind": "viz",
   "viz": {
    "kind": "rows",
    "title": "Tester feedback → changes",
    "head": [
     "TESTER",
     "CHANGE"
    ],
    "items": [
     {
      "to": "One creation button",
      "from": "“Creation buttons were too far apart”"
     },
     {
      "to": "Both blueprint types: biomes and custom buildings",
      "from": "“What if I want a specific biome AND building?”"
     },
     {
      "to": "Plain-language server errors",
      "from": "“I fear moments where I don't understand the server issue”"
     },
     {
      "to": "More visible creation and run buttons",
      "from": "“I almost didn't notice the create server button”"
     }
    ]
   }
  },
  {
   "t": "img",
   "note": "technical feedback → changes: console can send commands → platform-server messaging; different Google accounts → manual Drive connect; backups → import existing server files",
   "kind": "viz",
   "viz": {
    "kind": "rows",
    "title": "Technical feedback → changes",
    "head": [
     "TEAM",
     "CHANGE"
    ],
    "items": [
     {
      "to": "Platform-server communication",
      "from": "“The console already logs events, so it could send commands too”"
     },
     {
      "to": "Manual Google Drive connecting",
      "from": "“What if the user uses different Google accounts?”"
     },
     {
      "to": "Import option in World Setup",
      "from": "“We could also allow importing existing server files”"
     }
    ]
   }
  },
  {
   "t": "row",
   "items": [
    {
     "t": "img",
     "note": "— Console · error: Console wireframe, error state, first pass. / Console wireframe, error state, second pass.",
     "kind": "site",
     "src": [
      i29,
      i30
     ],
     "alt": [
      "Console wireframe, error state, first pass.",
      "Console wireframe, error state, second pass."
     ],
     "cap": "Console · error"
    },
    {
     "t": "img",
     "note": "— Step 3 · Backup: Server creation step three, first pass. / Server creation step three, second pass.",
     "kind": "site",
     "src": [
      i31,
      i32
     ],
     "alt": [
      "Server creation step three, first pass.",
      "Server creation step three, second pass."
     ],
     "cap": "Step 3 · Backup"
    }
   ]
  },
  {
   "t": "p",
   "h": "The spawn map’s commercial-use limits were unclear, so I revised the world stage around Chunkbase, a third-party seed preview."
  },
  {
   "t": "row",
   "items": [
    {
     "t": "img",
     "note": "— World: World wireframe, first pass. / World wireframe, second pass.",
     "kind": "site",
     "src": [
      i33,
      i34
     ],
     "alt": [
      "World wireframe, first pass.",
      "World wireframe, second pass."
     ],
     "cap": "World"
    },
    {
     "t": "img",
     "note": "— Step 2 · World: Server creation step two, first pass. / Server creation step two, second pass.",
     "kind": "site",
     "src": [
      i35,
      i36
     ],
     "alt": [
      "Server creation step two, first pass.",
      "Server creation step two, second pass."
     ],
     "cap": "Step 2 · World"
    }
   ]
  },
  {
   "t": "h2",
   "h": "Software left structured for next semester",
   "id": "software-left-structured-for-next-semest",
   "nav": "Scoping Software to the Foll"
  },
  {
   "t": "p",
   "h": "I left Software structured but unbuilt, since mod support belongs to next semester, and scoped where it goes next."
  },
  {
   "t": "img",
   "note": "mod loader map: Forge (heavy mods), NeoForge (modern Forge), Fabric / Quilt (lighter, first on new releases)",
   "kind": "viz",
   "viz": {
    "kind": "icons",
    "title": "Mod loaders for next semester",
    "items": [
     {
      "icon": "layers",
      "label": "Forge",
      "sub": "Heavy mods"
     },
     {
      "icon": "bolt",
      "label": "NeoForge",
      "sub": "Modern Forge, recent versions"
     },
     {
      "icon": "sparkle",
      "label": "Fabric / Quilt",
      "sub": "Lighter, first on new releases"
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
   "h": "Designing Beyond the Current Sprint’s Scope"
  },
  {
   "t": "p",
   "h": "Designing while building meant re-scoping every sprint; glancing at future sprints let me design without reworking earlier ones."
  }
 ]
};
export default data;
