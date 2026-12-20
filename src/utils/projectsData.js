export const projectsData = {
  'onward': {
    title: 'Onward',
    subtitle: 'a self-initiated concept for an AI agent that prepares hospital discharge referrals',
    summary: 'A working concept for an AI agent that prepares hospital discharge referrals so the coordinator can decide: every value linked to its source, every uncertainty explained in plain words, and nothing sent or booked without a person.',
    year: '2026',
    status: 'Live prototype',
    role: 'Sole designer and builder',
    timeline: 'December 2026',
    tools: ['React', 'TypeScript', 'TanStack Router', 'TanStack Query', 'Tailwind', 'Vitest', 'Playwright'],
    company: 'Self-initiated concept',
    platform: 'Desktop web app',
    scope: 'Problem framing, agent behaviour, UX, UI, design system, front-end build',
    outcomeTitle: 'Designing an agent that prepares, so people can decide',
    links: [
      { url: 'https://onward.tylerhagan.co.uk', label: 'Try the prototype' },
      { url: 'https://github.com/tylerhagan/Onward', label: 'Code' }
    ],
    inShort: {
      problem: 'Discharge letters are long and inconsistent, and coordinators have to turn them into aftercare referrals under time pressure, often re-reading the whole letter to find one value.',
      outcome: 'A working concept of an agent that drafts the referral, explains every value in plain language, links it to its source passage, and leaves every consequential decision to the coordinator.'
    },
    heroImage: { src: '/img/onward/01-overview.webp', alt: 'Onward overview: a large 3 counts the patients who need the coordinator, each with a reason, above the discharge queue, the places confirmed by discharge day and the agent log' },
    brief: [
      `Discharge coordinators turn long, inconsistent discharge letters into aftercare referrals under time pressure. An AI agent can do most of the reading, but in healthcare a confident mistake costs more than a slow answer, and an agent that hides its reasoning won't be trusted. Onward is a working concept where the agent prepares and the coordinator decides. It extracts the letter field by field, links every value to its source, explains every uncertainty in plain words, notices a placement gap on its own and replans when an offer falls through. It never sends patient data, books a place or changes a discharge date without a person.`,
      `To try it, open it on a desktop: start with Wagner, simulate the withdrawn offer, then decide Muster's three fields and send. Turn on Design notes in the header to see the reasoning behind each screen. All data is fictional.`
    ],
    sections: [
      {
        title: 'The problem',
        paragraphs: [
          `When a patient leaves hospital, someone has to find them the right aftercare: a rehab clinic, a nursing home, home care. That starts with the discharge letter, a few pages written by several people over several days, often in a hurry. Dates get updated in one place and not another. A physio note contradicts the ward note. Equipment needs are simply missing. Sometimes a page is a faint fax.`,
          `The coordinator reads all of it, extracts what providers need, finds providers who can take the patient on the right day, and chases replies, for a dozen patients at once.`,
          `An agent can do most of the reading and searching. The design question is everything around it: how the coordinator knows what to check, why the agent believes what it believes, what it may do on its own, and what happens when it's wrong or the world changes.`
        ]
      },
      {
        title: 'Principles',
        paragraphs: [
          `Five rules shaped every screen. They're written into the code as well as the design, so the prototype can't quietly break them.`
        ],
        bullets: [
          `The agent proposes, people decide. It extracts, searches, ranks and drafts. Sending patient data, accepting an offer or widening a search always needs the coordinator. Clinical and legal decisions, such as changing a discharge date, never move to the agent.`,
          `Reasons, not scores. No confidence percentages. A field is confident, needs a check, missing or on hold, and every non-confident field says why in plain words. When it can, the agent suggests an answer and explains it: "Suggested 22.12. A later note on page 3 records a new plan agreed with the daughter."`,
          `Evidence for everything. Every value links to the exact passage it came from, and the source follows whatever field you're on.`,
          `An offer is not a place. A rehab offer that starts two days after discharge is a risk, not a solution. Urgency is ranked by risk to the discharge first, then by date.`,
          `A failure never fails the whole case. An unreadable page puts only the fields that depend on it on hold. Everything else stays reviewable.`
        ],
        images: [
          { src: '/img/onward/11-design-notes.webp', alt: 'The timeline with Design notes switched on: numbered markers on the screen, and note 1 open, titled An offer is not a place, explaining why offers are drawn as dashed circles', caption: 'With Design notes on, each screen explains its own choices. Here, why an offer is drawn dashed.' }
        ]
      },
      {
        title: "Overview: what needs you, and why it's first",
        paragraphs: [
          `A big number says how many patients need the coordinator, each with a reason. The order follows risk, so Wagner, who leaves Thursday with no place that covers discharge day, comes before a letter that has been waiting longer. "Start with Wagner" goes straight to his next action.`
        ]
      },
      {
        title: 'Timeline: who leaves when',
        paragraphs: [
          `Each patient is a bar from admission to planned discharge, with a line for now. An offer that starts after discharge appears as a dashed circle with a dashed red gap. The shape makes a risk visible that a table would hide.`
        ],
        images: [
          { src: '/img/onward/02-timeline.webp', alt: 'Timeline of six patients across ten days. Wagner leaves on the 17th, but his only offer, a dashed circle on the 19th, is joined to discharge by a dashed red line marking a 2-day gap', caption: "Wagner's red gap: discharge on Thursday, the offer on Saturday." }
        ]
      },
      {
        title: 'Focus mode: one case, every choice on a key',
        paragraphs: [
          `For experienced coordinators working through a queue. Each open field shows the agent's suggestion and its reason, every option has a key, and the source passage follows the field you're on. "Approve and next" stays locked until every field is decided, and a deferred field still counts as open, because missing information doesn't mean nothing is needed.`
        ],
        images: [
          { src: '/img/onward/03-focus.webp', alt: "Focus mode on H. Muster: the discharge date field suggests 22.12. with its reason and numbered options, while the source panel shows the passage from page 3 the suggestion is based on", caption: "H. Muster's discharge date: the suggestion, its reason and its source passage side by side." }
        ]
      },
      {
        title: 'Full review: the whole letter',
        paragraphs: [
          `For new or cautious users. Fields on the left, the letter on the right in both modes, with numbered passages linked both ways: click a passage to find its field, select a field to find its passage. Both modes share one state, so a decision made in either shows in both. Together, the two modes let people choose how much oversight they want.`
        ],
        images: [
          { src: '/img/onward/04-review.webp', alt: 'Full review of H. Muster: fields needing a check on the left, and page 3 of the discharge letter on the right with passage 12 outlined as the source of the selected discharge date', caption: 'The selected field and its passage, numbered and linked both ways.' }
        ]
      },
      {
        title: "Failure: a page the agent can't read",
        paragraphs: [
          `Only the fields that depend on it go on hold. The coordinator can retry, upload a clearer copy or carry on without it, and the gap stays visible until it's resolved.`
        ],
        images: [
          { src: '/img/onward/05-failure.webp', alt: "E. Schmidt's review: page 3 couldn't be read, with options to upload a clearer copy, retry or continue without it. Four fields are on hold, waiting on page 3, and the letter panel marks the page as an unreadable fax scan", caption: "E. Schmidt's page 3 is a faint fax: four fields wait, the other ten stay reviewable." }
        ]
      },
      {
        title: 'Final review: what you decided, and who receives it',
        paragraphs: [
          `The coordinator's three decisions next to what the agent suggested (accepted, changed or added), then the recipients. When the coordinator overrides a suggestion, one optional tap records why ("Ward told me", "Suggestion misread the letter"). The reason shows here and in the audit log, where the ward lead reviews patterns. It doesn't silently retrain the agent: people decide what it learns.`,
          `Sending patient data to providers is a data-protection decision, so every provider is listed with distance, availability and why they match, each with a checkbox, alongside exactly what they'll see. A provider that can't admit by discharge day is left out by default, with the reason.`
        ],
        images: [
          { src: '/img/onward/08-final-review.webp', alt: "Final review for H. Muster: a table of three decisions against the agent's suggestions, one accepted, one changed with the reason Ward told me, one added. On the right, three of four matching providers are ticked, with the fields they will see", caption: 'Three decisions against the suggestions, then exactly who receives what.' }
        ]
      },
      {
        title: 'Replanning: the agent acts, within limits',
        paragraphs: [
          `The agent notices Wagner's gap on its own, checks providers within the distance it's allowed to search, and ranks four options by: covers discharge day, then fewest moves, then distance. Each option says what it costs and exactly what it needs from the coordinator. When the offer is later withdrawn, it cancels its own drafts (nothing had been sent, so there's nothing to undo), re-checks and re-ranks in under a minute.`
        ],
        images: [
          { src: '/img/onward/06-placement.webp', alt: "Wagner's placement: Wagner leaves Thursday and the only offer starts Saturday. The agent has ranked ways to close the gap, the first marked Suggested, and lists what it did and what it may do on this case", caption: 'Before: the agent has found the gap and ranked the ways to close it.' },
          { src: '/img/onward/07-replanned.webp', alt: "After the offer is withdrawn: the drafts are struck through as no longer needed, two new options are ranked with Cardio-Reha Süd suggested, and the agent's log ends with Notified you. Sent nothing", caption: 'After "Simulate: offer withdrawn": drafts cancelled, options re-ranked.' }
        ]
      },
      {
        title: 'Permissions: what the agent may do',
        paragraphs: [
          `One page, three columns: on its own, asks you first, never. The rule of thumb is that the agent works alone only where a mistake is cheap to undo and no data leaves the hospital. Every agent action is logged against these levels, and the code refuses any step at the wrong level.`,
          `Autonomy is earned, not assumed: a ward lead can move an action from "asks you first" to "on its own" once the log shows its drafts rarely need changing. The "never" column can't move.`
        ],
        images: [
          { src: '/img/onward/09-permissions.webp', alt: 'What the agent may do: three columns listing actions it takes on its own, actions that ask you first, such as sending a referral, and actions it never takes, such as changing a discharge date', caption: 'On its own, asks you first, never.' }
        ]
      },
      {
        title: 'Process',
        subsections: [
          {
            title: 'Exploring the look',
            paragraphs: [
              `I started from the review flow, then explored nine visual directions for the overview on a shared canvas: bento tiles, precision dark, ambient glass, editorial, light precision, warm clinical, and two structural ideas, the patient timeline and focus mode. Dark interfaces were ruled out for bright wards and shared screens. The final language blends soft rounded tiles with editorial type: big, tight headlines and numbers, calm small text, one bold blue moment per screen.`
            ],
            images: [
              { src: '/img/onward/board-overview.webp', alt: 'Canvas board for the overview: the blue hero tile, agent status, places by discharge day and the discharge queue, with the agent log as a black tile', caption: 'The overview board. The black agent log later moved to the margin.' },
              { src: '/img/onward/board-placement.webp', alt: "Canvas board for Wagner's placement: four ranked options to close the gap, with what the agent did and what it may do on this case", caption: "The board for Wagner's placement, before the build." }
            ]
          },
          {
            title: 'Status colour with one meaning each',
            paragraphs: [
              `Ink means it needs you, red means blocked or at risk, blue means the agent is working, green means done. I deliberately dropped amber: it reads as a generic warning rather than "your turn". Solid black is reserved for primary actions, so it never has three jobs.`
            ]
          },
          {
            title: 'Taking critique',
            paragraphs: [
              `I asked for an outside review halfway through and acted on most of it:`
            ],
            bullets: [
              `Priority was wrong. The overview recommended a letter check over a patient leaving in two days without a place. Risk now ranks first, and every case says why it's where it is.`,
              `Counts didn't add up across screens. They now come from one function, and a test checks them.`,
              `"Approve" was enabled with decisions still open, and "Review and send" promised more than it did. Both are now locked with their reason, and the button is "Continue to final review".`,
              `The agent only flagged problems. It now suggests answers with reasons, and missing fields can be deferred instead of dismissed.`,
              `"14 matching providers" was a vague, risky number. It became an explicit recipient list.`,
              `The biggest gap was the agent's own initiative, which led to the replanning and permissions screens.`
            ]
          },
          {
            title: 'Letting the build correct the design',
            paragraphs: [
              `Building it surfaced two contradictions in my own boards: the suggested option broke the ranking rule I had written, and one screen showed a provider the agent wasn't allowed to have searched for. I fixed the boards to match the code. From then on the boards owned layout and the code owned wording.`
            ]
          }
        ]
      },
      {
        title: 'Built to ship',
        paragraphs: [
          `Onward is a working app, not a click-through. Craft is judged by what people actually use, so I built it to production habits. I work with AI tools daily in my own process, here for building and reviewing, and alongside canvas exploration and critique.`
        ],
        bullets: [
          `A familiar stack. React and TypeScript as a client-side app, TanStack Router and Query, Tailwind with design tokens taken straight from the canvas. A typical modern HealthTech frontend stack, so it would slot into a real team.`,
          `A system, not a set of screens. A patterns page shows the tokens (four tones plus neutral, radius, a type scale from hero to caption) and the real components, each with when to use it and when not to. The screens use the same tokens, so the page can't drift from the product.`,
          `Rules in code, not just in pictures. Urgency, "an offer is not a place", the send gate and the agent's permission levels are functions with tests. The UI can't send while a field is open, and the agent can't take a step above its level.`,
          `Keyboard first and accessible. Real buttons and links, managed focus, decisions announced to screen readers, and automated accessibility checks on every screen.`,
          `Tested end to end. Unit tests for the rules and browser tests for the main flows: deciding a case by keyboard, sending to chosen providers, the withdrawal and replanning, retrying a failed page.`,
          `Honest about what's mocked. The extraction isn't live AI. Letters, fields and provider replies are scripted example data behind a mock API with realistic delays, so loading, polling and failure states behave as they would against a real backend. The demo keeps your progress through a refresh, and "Reset demo" starts again.`
        ],
        images: [
          { src: '/img/onward/10-patterns.webp', alt: 'The Patterns page: tokens on the left (four tones plus neutral, black for primary actions only, radius) and real components on the right, each with when to use it and when not to', caption: 'The patterns page: tokens and the real components, with when to use each.' }
        ]
      },
      {
        title: 'What I would do next',
        paragraphs: [
          `The pattern underneath Onward isn't specific to healthcare. An agent that proposes with reasons, links every value to its source, and works within stated permissions fits any workflow where messy documents turn into decisions: contracts, customs declarations, insurance claims.`
        ],
        bullets: [
          `Put it in front of coordinators. Five sessions with discharge coordinators to test the two biggest assumptions: that reasons beat scores, and that the timeline view changes how they prioritise.`,
          `Measure trust, not just speed. The override reasons are the start of this. Next is tracking how often suggestions are accepted, changed or deferred, and which reasons lead to changes. A rising accept rate is only good if errors don't rise with it.`,
          `Let wards tune the agent. The ranking order and the search distance are ward-level settings in the design. The next step is making them editable, with the audit log showing who changed what.`,
          `German first. The UI is in English for this concept, but the letters are German. A real version would be German-first, with clinical terms checked by the people who use them.`
        ]
      }
    ]
  },

  // ——— Enpal work, Mar–Sep 2026: the design family and the products built on it.
  // /work/design-family redirects here (vercel.json). ———
  'enpal-product-work': {
    // Headline figure for the share card (scripts/generate-og-card.mjs); only facts stated in the case
    headline: 'Ship time −20% · Kick-off time −50%',
    title: 'One Foundation, Three Products',
    subtitle: 'The Enpal design family, and the portal, website and back office built on it',
    // Card copy on the home index, and the meta description for /work/<id>
    summary: 'As founding designer of a new venture, I built one shared design foundation and used it to ship a customer portal, a marketing site and a back-office tool. Cut ship times by 20% and kick-off times by 50%.',
    year: '2026',
    status: 'Shipped · in use at Enpal',
    role: 'Founding Designer / Design Engineer',
    timeline: 'Mar – Sep 2026',
    tools: ['Figma', 'Design Tokens', 'React', 'TypeScript', 'shadcn/ui', 'Ant Design'],
    company: 'Enpal Energy',
    platform: 'Web, mobile & internal tools',
    scope: 'Design system, token pipeline, UX/UI, prototyping',
    kpis: [
      { label: 'Ship time', value: '−20%', suffix: 'across product teams' },
      { label: 'Kick-off time', value: '−50%', suffix: 'for new projects' }
    ],
    heroImage: { src: '/img/design-family/ds-docs-hero-light.webp', alt: 'Enpal design family documentation site' },
    // Live docs site exists (folio-ee.vercel.app), deliberately not linked publicly yet.
    brief:`Enpal Energy was a new venture within the Enpal group, and I was its founding designer. Its products ran from consumer marketing to dense internal software: one brand, very different contexts. New products needed a system from day one, and design decisions needed to land in code without loss. So I built one shared foundation, the Enpal design family, and used it to ship a customer portal, a marketing site and a back-office tool in parallel. Teams shipped on brand from the start, cutting ship times by 20% and kick-off times by 50%.`,
    sections: [
      {
        title: 'Why a family, not a system',
        paragraphs: [
          `The trigger was practical. Enpal Energy was standing up new surfaces, a customer portal and a back-office platform among them, and they needed a system from day one rather than a retrofit later. At the same time, design-to-code handoff was slower and lossier than it should have been: decisions made in Figma were being re-derived in code and drifting a little each time.`,
          `The harder question was structural. A marketing page selling to homeowners, a returning customer managing their energy and an operations screen full of data tables have almost nothing in common visually, yet they belong to the same brand and often serve the same customer. One monolithic system would have flattened those contexts into a compromise that served neither. Fully separate systems would have fractured the brand and multiplied the maintenance. The answer I landed on was a family: one parent layer holding the primitives every surface shares, and product systems above it that are free to feel different precisely because the foundations underneath them are identical.`
        ]
      },
      {
        title: 'My role',
        paragraphs: [
          `My official title at Enpal was Senior Product Designer. In practice this work was product design engineering: I made the case for the family, designed the token architecture and the systems themselves, and built the delivery end to end, including the documentation site, the token pipeline, the React/shadcn registry and the Ant Design theme. The mobile team owned NEMO day to day; it consumed the shared primitives like everything else.`,
          `That last mile matters to me. A design system that stops at a Figma library is a picture of a system. The version teams actually adopt is the one that turns up in their codebase, so I chose to own that part rather than hand it over.`
        ]
      },
      {
        title: 'One parent, three dialects',
        paragraphs: [
          `Four systems, one hierarchy. The parent holds what everyone shares; each product system speaks its own dialect on top.`
        ],
        images: [
          { src: '/img/design-family/system-overview-light.webp', caption: `enpal.design: the family's home, with the system architecture front and centre` }
        ],
        subsections: [
          {
            title: 'Enpal DS, the parent layer',
            paragraphs: [
              `Five brand colour ramps, a two-family type system (Poppins for display, Inter for UI and data), a 14-step spacing scale on a 4pt grid, and six radius values. Every product system maps to these primitives under its own prefix: same values, different namespace. Cross-system consistency is enforced by construction rather than by review.`
            ]
          },
          {
            title: 'NEMO, consumer mobile',
            paragraphs: [
              `The system for the iOS and Android consumer apps. Native-feeling, touch-optimised patterns, maintained by the mobile team on top of the shared foundations.`
            ]
          },
          {
            title: 'VERSO, consumer web',
            paragraphs: [
              `Mirrors NEMO's warmth on the web for marketing surfaces: pill buttons, elevation cards, generous spacing, editorial layouts, and dark mode.`
            ]
          },
          {
            title: 'FOLIO, software UI',
            paragraphs: [
              `The dense end of the family, serving the customer portal and internal software. Built for data tables, forms and workflow screens where efficiency beats atmosphere. This is where the token architecture earns its keep: tabular numerals for column alignment, a chart palette kept deliberately separate from status colours, and a four-tier text hierarchy for layered information.`
            ],
            images: [
              { src: '/img/design-family/system-patterns.webp', caption: `FOLIO's documented patterns: portal navigation and the live tariff dashboard` }
            ]
          }
        ]
      },
      {
        title: 'Decisions I would defend',
        paragraphs: [
          `A few of the calls that shaped the family, and the reasoning behind them.`
        ],
        subsections: [
          {
            title: 'Semantic tokens are the only public surface',
            paragraphs: [
              `The family carries 170+ tokens in two tiers: primitive scales and semantic roles. Components are only allowed to consume the semantic layer; raw primitives stay private to it. That one rule is what makes dark mode a mapping exercise instead of a redesign. Surfaces invert to ink-derived backgrounds, text inverts to paper, amber lifts one step for legibility, and shadows become soft inset glows, all without a single component changing.`
            ],
            images: [
              { src: '/img/design-family/system-overview-dark.webp', caption: 'The same page in dark mode: a remap of semantic roles, not a redesign' }
            ]
          },
          {
            title: 'Yellow is for conversion, nothing else',
            paragraphs: [
              `The family holds to five written non-negotiables. The brand's yellow is reserved for conversion moments; in dense UI the default is ink; amber carries the secondary brand voice; paper dominates surfaces; and decoration gives way to restraint, soft glows and multi-stop shadows rather than borders and ornament. Writing these down gave design reviews a shared language. 'That button should not be yellow' stopped being an opinion and became a rule you could cite.`
            ],
            images: [
              { src: '/img/design-family/system-components.webp', caption: 'The mixed CTA strategy in the component docs: yellow for conversion, ink for dense-UI primaries' }
            ]
          },
          {
            title: 'Meet teams in the framework they already use',
            paragraphs: [
              `My surfaces, the portal and back office in the VPP energy space, run on React with shadcn. But the wider organisation has internal dev teams with an established Ant Design stack, and a system those teams cannot consume is a system they will work around. So the family ships both: a React/shadcn registry for the product surfaces, and an Ant Design theme generated from the same tokens so existing teams elsewhere in the org can adopt the family without retooling.`,
              `The pragmatism cuts both ways. shadcn had no real data table, so rather than build one from scratch the back office runs shadcn with Ant Design's table inside it, themed to match. Nobody has ever noticed the seam, which is rather the point. Purity lost, adoption won.`
            ]
          },
          {
            title: 'Motion that earns its place',
            paragraphs: [
              `Quiet by default: 220ms ease-out for standard transitions, instant response on hover and focus, entrance animation reserved for genuinely new content. One signature is allowed to breathe, a 2.4s amber pulse on live indicators, and it is the only ambient motion in the system. Reduced-motion preferences are respected throughout, with state still communicated through colour and opacity.`
            ]
          }
        ]
      },
      {
        title: 'The delivery layer',
        paragraphs: [
          `Everything flows from a single token source. It generates the CSS custom properties and JSON packages developers pull, and the Figma Variable collections designers work with, so both sides of the handoff read from the same file. When a value changes, it changes everywhere or nowhere.`,
          `Documentation lives on a site I designed and built: foundations, components, patterns, templates, email, brand and assets, with getting-started paths for designers, developers and product teams.`,
          `The family is also AI-first by design. Every system ships a written markdown brief covering the non-negotiables, palette logic, component conventions and, just as importantly, what not to do. The docs put this front and centre: drop FOLIO.md into a Claude project and an assistant can build portal surfaces to the system's rules without constant prompting. Guidelines written for machines turn out to be excellent guidelines for people too; the discipline of making rules explicit enough for an AI removes the ambiguity that humans were tripping over anyway.`,
          `Releases are versioned with a changelog, v1.9.0 when I left. Consuming teams can see what changed and when. It sounds basic, and it is, but it is also the difference between a system teams trust and a system teams fork.`,
          `Ownership ran hub and spoke. I owned the parent layer, FOLIO and VERSO; the mobile team owned NEMO. The non-negotiables and the token contract were the interface between us: full autonomy inside each system, agreement at the boundary.`
        ],
        images: [
          { src: '/img/design-family/system-foundations.webp', caption: 'Foundations: colour scales, usage rules, and the AI brief given top billing' },
          { src: '/img/design-family/system-brand.webp', caption: 'The brand rulebook: three marks, three contexts, with usage rules for each' }
        ]
      },
      {
        title: 'Consumer web: the marketing site (VERSO)',
        paragraphs: [
          `The brief here was brand and tone: set a confident north star for Enpal Energy's consumer web, not win a conversion test. So I designed a landing page in the VERSO language, all expressive display type, a real-photo hero, pill buttons and borderless cards on a deep ink surface warmed by the family's aurora wash.`,
          `The tariff calculator is the one conversion moment on the page, so it's the thing that earns the reserved brand yellow, and everything else stays quiet around it. The trust signals (independent reviews, households served, certification) sit right under the headline.`,
          `It matters to the system because it proved the shared primitives could stretch from a calm product dashboard all the way to an expressive consumer page, without either one feeling like a different brand. The jump from landing page into the portal is a deliberate VERSO-to-FOLIO handoff.`
        ],
        images: [
          { src: '/img/enpal-product-work/marketing-landing-hero.webp', caption: 'Consumer landing (VERSO): real-photo hero, with the tariff calculator as the one conversion moment' }
        ]
      },
      {
        title: 'The customer portal (FOLIO)',
        paragraphs: [
          `The portal is where a customer manages their energy: consumption, meter readings (Zählerstand), tariff and billing. It's a returning-user surface, so it follows FOLIO's calm, dense conventions (ink primaries, status pills, one restrained upsell), in German, with full light and dark support.`,
          `The overview pulls together the next payment, the last meter reading, a live tariff timeline showing the cheaper and standard windows, and a savings breakdown against the local basic supplier. Contextual nudges, like a cheaper window tonight or a cold weekend ahead, only show up when they're actually useful.`,
          `I took it from a high-fidelity interactive prototype through to a production-ready TypeScript scaffold: React, Vite and React Router, consuming FOLIO as a shadcn registry with no vendored CSS, plus a typed API contract with mock fixtures. The idea was that backend and frontend could build the first version without having to re-argue routes, contracts or design-system bindings.`
        ],
        images: [
          { src: '/img/enpal-product-work/portal-proto-light.webp', caption: 'Customer portal overview (FOLIO), light' },
          { src: '/img/enpal-product-work/portal-proto-dark.webp', caption: 'The same overview, dark mode' },
          { src: '/img/enpal-product-work/portal-mvp-light.webp', caption: 'Sign-in from the production TypeScript build' }
        ]
      },
      {
        title: 'The back office: Hyperion',
        paragraphs: [
          `Hyperion is the operational counterpart to the portal, a focused customer-360 tool for the teams who actually run the energy business. It uses the exact same FOLIO tokens and components as the portal, with a thin back-office layer on top, which is probably the clearest proof that the foundation carries all the way from a customer-facing product to dense internal software.`,
          `The customer view uses a products-as-context pattern: pick a product or contract on the left and the Registration, Contract, Payment and Communications tabs update on the right, right down to the regulated market identifiers (MaLo, MELO, DSO, TSO). Status pills are the shared language across customers, contracts and products, a two-tier navigation keeps top-level taxonomy and per-section context apart, and a ⌘K command palette is the global launcher. Everything shown here runs on fictional fixture data.`
        ],
        images: [
          { src: '/img/enpal-product-work/hyperion-detail-light.webp', caption: 'Hyperion: customer-360 detail (light)' },
          { src: '/img/enpal-product-work/hyperion-detail-dark.webp', caption: 'Customer-360 detail, dark mode' },
          { src: '/img/enpal-product-work/hyperion-dashboard-light.webp', caption: 'Operations dashboard: active customers and onboarding funnel' },
          { src: '/img/enpal-product-work/hyperion-cmdk-light.webp', caption: 'The ⌘K command palette: search, jump and run actions' }
        ]
      },
      {
        title: 'Design-engineering craft',
        paragraphs: [
          `A few decisions that don't really show up in a screenshot but made the pace possible:`
        ],
        bullets: [
          `Tokens are the single source of truth. The CSS, the shadcn registry, the Ant theme and the Figma variables are all generated from one token file, so a change propagates everywhere instead of forking.`,
          `Products consume the system, they don't copy it: a shadcn registry or a single stylesheet link, nothing vendored.`,
          `Theming with no flash. A shared storage key and a pre-paint script set the theme before the CSS parses, and the View Transitions API handles the cross-fade. Light and dark are equal citizens.`,
          `Prototype to typed scaffold as a deliberate handoff: a single-file interactive demo to agree on the feel, then a strict-TypeScript scaffold that locks down routes, contracts and design-system bindings.`,
          `Governance as design: adoption is informed or requested, never forced, with a written propagation order from system to portal to web.`
        ]
      },
      {
        title: 'Outcomes',
        paragraphs: [
          `One foundation now carries three surfaces: a consumer landing page, a customer portal (a prototype plus a production-ready TypeScript scaffold), and an internal customer-360 tool, all speaking the same visual language, in light and dark. All three are in use at Enpal.`,
          `New surfaces start from the system rather than from a blank file, so product teams stopped building custom UI per project: ship times fell by 20% and new projects kicked off in half the time. Screens are assembled from documented components on shared tokens, with accessibility inherited rather than re-argued per screen (WCAG AA contrast, focus states and keyboard patterns are specified at system level).`,
          `Design decisions land in code unchanged. Because the registry and the themes are generated from the token source, the gap between the Figma file and the shipped screen largely stopped being a review topic. And the brand holds from one end of the company to the other: the same ramps and type serve a marketing hero and an operations table without either pretending to be the other.`,
          `The venture was later merged back into the parent company after its ways of working were adopted group-wide.`
        ],
        bullets: [
          '170+ design tokens across primitive and semantic layers, generated as CSS, JSON and Figma Variables from one source',
          '25+ documented components and 11 documented product patterns, light and dark throughout',
          'Four systems on one parent layer, consumed across mobile, consumer web and internal software',
          'Versioned releases with a changelog, v1.9.0 when I left'
        ]
      },
      {
        title: 'What I would do next',
        paragraphs: [
          `Some of it was already in motion. Proper package distribution for the developer artefacts (the shadcn theme and components and the Ant Design theme) was the next step when I left, with the DevOps approach already mapped out on a dedicated branch: versioned packages teams install rather than files they download.`,
          `Beyond that, it is worth being clear about where the system was thin. When I left, adoption was ahead of governance: the contribution model was still 'talk to me', which worked at that scale and wouldn't at twice it. Next I'd have added usage analytics on tokens and components, so deprecation decisions are informed rather than felt, and continuous Figma-to-code parity checks, because drift between the library and the registry is the failure mode to watch.`,
          `If you would like the tour, the documentation site is the best artefact. It is both the system's home and a demonstration of the system describing itself. Ask me for the link.`
        ]
      }
    ]
  },

  'offer-tool': {
    headline: '−72% offer creation time · +42% conversion',
    title: 'Offer Tool',
    subtitle: 'Sales enablement software for multi-national teams',
    summary: 'Multi-national B2B/B2C sales tool taken from on-the-ground field research to shipped MVP. Cut offer creation time by 72% and lifted sales conversion 42%.',
    year: '2025',
    status: 'Private Active Use',
    role: 'Senior Product Designer',
    timeline: 'May 2024 - Jan 2025',
    tools: ['Figma', 'Storybook', 'React', 'Lokalise'],
    company: '1KOMMA5°',
    platform: 'Web · tablet & screen-share',
    scope: 'Field research, UX/UI, design system, build support',
    outcomeTitle: 'Cutting offer creation time by 72% for a multi-market solar sales team',
    heroImage: { src: '/img/offer-tool/ot-concept.webp', alt: 'System Builder: choosing a pre-configured energy concept' },
    brief: `Our objective was to design a fit-for-purpose sales tool to enable 1KOMMA5°'s international teams to sell their solar and energy solutions more efficiently, reliably, and intuitively. Utilising a consistent design language, implementing a design system.`,
    keyGoals: [
      'Reducing cognitive load and manual input errors',
      'Leveraging the newly integrated ZohoCRM back-office system',
      'Streamlining the end-to-end customer engagement and offer creation process'
    ],
    discovery: {
      title: 'Discovery & Definition',
      content: `Our research process began on the ground with the local teams in Berlin and Hamburg, followed by a trip to Sweden, the pilot launch market.`,
      research: [
        '1-on-1 shadowing during both remote and on-site sales calls',
        'Workshops, surveys, and feedback sessions with sales agents and leadership',
        'In-depth mapping of existing workflows using disparate Google Sheets, Excel, and presentation decks'
      ],
      insights: [
        'Difficulty building trust for such a high-value investment',
        'Lack of brand consistency and trust-building materials',
        'Frustration with disjointed tools and complexity when configuring custom energy systems'
      ]
    },
    solution: {
      title: 'Solution',
      intro: 'We designed a sales tool optimised for use in video calls (screen sharing) and on tablets by field and showroom agents.',
      features: [
        {
          title: 'Customer Portal',
          description: 'Enables quick creation and management of customer profiles, integrated directly with ZohoCRM.',
          images: [
            '/img/offer-tool/ot-customerlist.png',
            '/img/offer-tool/ot-customer-add.png'
          ]
        },
        {
          title: 'Pitch Section',
          description: 'Sales reps are supported with structured, persuasive content, tailored by market. Utilising 3D assets, and slick animations. I worked closely with the marketing team to ensure messaging aligned with brand standards and customer expectations. Utilising fundamental principles like progressive disclosure to take the user on a journey with a convincing story line. Click the images below to see the expanded full views.',
          images: [
            '/img/offer-tool/ot-pitch.webp',
            '/img/offer-tool/heartbeat-breakdown-pitch.webp',
            '/img/offer-tool/ot-breakdown.png'
          ]
        },
        {
          title: 'System Builder',
          description: 'A visual, interactive module resembling a web store. Agents select from pre-configured templates (customised per country) to speed up offer creation. Live values (e.g. production, consumption, ROI) are dynamically calculated based on customer data.',
          images: [
            '/img/offer-tool/ot-concept.webp',
            '/img/offer-tool/ot-multi-site-offer.png',
            '/img/offer-tool/ot-configuration.webp',
            '/img/offer-tool/ot-summary.png'
          ]
        },
        {
          title: 'Cockpit and Automations',
          description: 'Make everything available from the system builder allowed us to keep the user in the flow, reducing interruptions to sales. A robust configurable rules system; alerting and warning or preventing sales users from creating packages or systems that do not work or are not possible.',
          images: ['/img/offer-tool/sidebars.webp']
        }
      ]
    },
    // Each decision is traced to a research insight or goal stated elsewhere in this case
    decisions: [
      {
        title: 'Built for screen-share and tablet, not the desk',
        why: 'Agents sell on video calls and face to face in showrooms and in the field, so every screen had to read well when shared and work by touch.'
      },
      {
        title: 'Country templates instead of a blank configurator',
        why: 'Configuring custom energy systems was one of the biggest frustrations in research. Pre-configured packages per market let agents start from a sensible offer and adjust from there.'
      },
      {
        title: 'Stop impossible systems at configuration time',
        why: 'Reducing manual input errors was a core goal, so a configurable rules system warns agents, or stops them, before they build a package that cannot work.'
      },
      {
        title: 'A story-led pitch, built with marketing',
        why: 'Agents struggled to build trust for a high-value purchase and lacked consistent materials. The pitch uses progressive disclosure and on-brand 3D assets, tailored by market.'
      },
      {
        title: 'Localisation in the pipeline from day one',
        why: 'Sweden was the pilot market, so multi-language content was needed from the start. Lokalise let non-technical teams update strings without engineering.'
      }
    ],
    development: `Once the prototype was validated, I worked closely with our engineering team to plan and develop an MVP. We maintained daily stand-ups and incremental usability tests. Lokalise was integrated early on to handle multi-language content, allowing non-technical team members to update strings without engineering overhead. Feedback from the Swedish team helped us refine the tool in real time, ensuring local needs were met ahead of rollout.`,
    results: {
      kpis: [
        { label: 'Offer Creation Time', value: '72%', suffix: 'reduction' },
        { label: 'Sales Conversion Rate', value: '42%', suffix: 'increase' },
        { label: 'Customer Decision Time', value: '33%', suffix: 'faster' },
        { label: 'Data Input Error Rate', value: '98%', suffix: 'reduction' }
      ],
      additionalWins: [
        'Reduced training time for new agents',
        'Increased sales team satisfaction',
        'Improved consistency and standardisation of offers across markets',
        'Marked improvements in NPS, CES, and churn rate'
      ]
    },
    aiUsage: [
      'Consolidation and summarisation of Survey data',
      'Automated language string replacements for ease of multi-language design'
    ]
  },
  
  'field-service': {
    headline: 'Critical data entry: 38% → 97%',
    title: 'Field Service App',
    subtitle: 'Mobile application for internal company use',
    summary: 'Complete reimagination of a field service app with custom design system, from research to deployment. Raised critical data entry from 38% to 97%.',
    year: '2023',
    status: 'Private Active Use',
    role: 'Senior Product Designer',
    timeline: 'March - October 2023',
    tools: ['Figma', 'Token Studio', 'Storybook', 'React Native'],
    company: 'EIGENSONNE',
    platform: 'iOS & Android',
    scope: 'Research, UX/UI, prototyping, design system',
    outcomeTitle: 'Raising critical field data entry from 38% to 97%',
    kpis: [{ label: 'Critical data entry', value: '97%', suffix: 'up from 38%' }],
    heroImage: { src: '/img/field-service/preview-one.webp', alt: 'Field service app: navigation and installation dashboard' },
    overview: {
      problem: 'After utilising an off-the-shelf product for a number of years, many UX roadblocks were being hit, with required input being missed and communication requiring extra tooling.',
      outcome: 'I designed and prototyped a new application to better serve the business needs. Increasing efficiency, reducing costs and improving necessary data entry from 38% to 97%. With improved onboarding, utilised gamification techniques and ease of use. I also supported the development with storybook components and design tokens.'
    },
    process: [
      { step: '01', title: 'Project Start', description: 'Initial brief and project start based on prioritised needs (OKR)' },
      { step: '02', title: 'Requirements', description: 'Business Needs & Goals. Who is it for? What personas? User flow? Project Scope? Reasonable existing comparisons?' },
      { step: '03', title: 'Research', description: 'Discovery phase through research and review. Internal existing product research. Stakeholder Interviews. User Interviews.' },
      { step: '04', title: 'User Flows', description: 'Initial draft flows. Whiteboard session with key stakeholders. Emphasise and prioritise primary flows. Testing and Presentation.' },
      { step: '05', title: 'Early Ideation', description: 'Information Architecture. Wireframes. Structure focus. Wireframe Reviews.' },
      { step: '06', title: 'Prototype & Design Share', description: 'Prototype created to illustrate full flows and make dev handoff easier. Key animations and interactions created. Stakeholder & Engineer Design Share and Reviews. Iteration if required.' },
      { step: '07', title: 'Usability Testing', description: 'User Tests & Feedback. Results Share. Iteration.' },
      { step: '08', title: 'Final Reviews & Iterations', description: 'Stakeholder & Engineering Sign off. Business Presentation (where required). Iteration.' },
      { step: '09', title: 'Deliverable Handoff', description: 'Implementation (Prototype commenting for questions). Consistent UX/PD & PM Communication. Post UX Review. Metrics established.' },
      { step: '10', title: 'Post Project', description: 'Beta build testing, reviews. Limited potential iteration. Future goals established.' }
    ],
    definition: 'With a heuristic review, a definition map on the project was critical to start the design process with all key issues and pain points in one place. This allows the team and I a holistic view from which to build the best approach.',
    definitionImage: '/img/field-service/journey-map.png',
    solution: {
      objectives: [
        'Operational Efficiency: The primary focus was on streamlining internal processes related to installation tracking, performance monitoring, and customer management to improve overall operational efficiency.',
        'Cost Reduction: By automating manual tasks and optimising workflows, the application aimed to reduce operational costs associated with inefficiencies and errors.',
        'Data Accuracy Improvement: Accurate data entry and management were crucial for ensuring the reliability of system performance metrics and customer information. The new application incorporated validation checks and guided flows to minimise errors and discrepancies.'
      ],
      images: [
        { src: '/img/field-service/preview-one.webp', caption: 'Navigation and Dashboard' },
        { src: '/img/field-service/preview-two.webp', caption: 'Installation Checks and Photo Upload' },
        { src: '/img/field-service/preview-three.webp', caption: 'Preparation Checklist and Reports' }
      ]
    },
    results: 'The design and prototyping of the application exemplify the transformative impact of strategic design interventions in addressing complex operational challenges. By focusing on efficiency, cost reduction, data accuracy, and gamification, we delivered a solution that not only met but exceeded expectations.'
  },
  
  'monitoring-app': {
    title: 'Monitoring & Customer App',
    subtitle: 'concept and live prototype',
    summary: 'EIGENAPP v2 answers first and shows data second: a live house that follows the real sun, a plan until tomorrow morning, and clear guidance on dynamic prices. A full design system and a working prototype on a simulated home.',
    year: '2026',
    status: 'v1 released Q1 2024 · v2 unreleased, live prototype',
    role: 'Senior Product Designer',
    timeline: 'v1 2022 · v2 started at EIGENSONNE',
    tools: ['Figma', 'Design Tokens', 'React Native', 'Web prototype'],
    company: 'EIGENSONNE',
    platform: 'iOS & Android (prototype on the web)',
    scope: 'Concept, UX, UI, design system, illustration, prototype',
    outcomeTitle: 'EIGENSONNE from data sheet to answer',
    demo: { url: 'https://eigenapp.tylerhagan.co.uk', label: 'live prototype' },
    heroImage: { src: '/img/eigen-app-v2/01-hero-home-day-night.webp', alt: 'EIGENAPP v2 Home at midday and in the evening' },
    brief: `EIGENAPP v1 showed homeowners plenty of data about their solar system but left them to work out what it meant. It answered "what are the numbers?" when people were asking "is everything fine, and do I need to do anything?" v2 answers first and shows data second: a live house that changes from day to night with the real sun, a plan for the hours until tomorrow morning, and clear guidance on dynamic electricity prices. It is delivered as a full design system and a working prototype driven by a simulated home energy system.`,
    sections: [
      {
        title: 'Context',
        paragraphs: [
          `I designed EIGENAPP v1 at EIGENSONNE in 2022. It was the company's first ongoing touchpoint after installation, and testers told us they could check their system at a glance and trusted it more than the hardware manufacturer's own app. It shipped in 2024.`,
          `It was also one of my first full mobile products, and it shows. Work on a v2 started at EIGENSONNE alongside the feature designs for later releases, but it never got to ship. In 2026 I picked it back up, finished the concept with everything I have learned since, and built a working prototype. The prototype runs on simulated data.`
        ]
      },
      {
        title: 'What v1 got right, and where it fell short',
        paragraphs: [
          `v1 had the right instincts: a calm teal brand, an animated energy flow where speed showed intensity, and visible system health to build trust. Looking at it again:`
        ],
        bullets: [
          `Everything had the same weight. The date, sunrise times and a large "System verbunden" tile took the best space. Connection status matters only when it breaks.`,
          `The flow diagram showed values but not direction. You could see 1,4 kW on a line, but not whether it was going into the battery or out of it.`,
          `The day chart plotted a percentage with a two-item legend for one line. It looked like analytics and explained very little.`,
          `Nothing looked ahead. Solar owners plan around the sun, the battery and, increasingly, hourly electricity prices. v1 only showed the present and the past.`
        ],
        images: [
          { src: '/img/eigen-app-v2/02-v1-before.webp', caption: 'v1 screens with three annotations' }
        ]
      },
      {
        title: 'Principles for v2',
        bullets: [
          `Answer first, data second. Every Home state opens with a plain sentence: what is happening, then what it means.`,
          `One colour, one meaning. Sun is yellow, battery green, house petrol, grid blue. The same everywhere, in light and dark. Price uses a single orange scale where lighter means cheaper.`,
          `Calm until it matters. Status is a small pill until something is wrong. Then it takes over, explains what happened in human terms and says what to do.`,
          `The app follows the sun. Light while the panels produce, dark after sunset at the customer's location.`
        ]
      },
      {
        title: 'Exploring the Home screen',
        paragraphs: [
          `I kept the structure and the content decisions fixed and explored the identity in three directions, each in a midday and an evening state:`
        ],
        bullets: [
          `A, calm: v1's structure, trimmed and refined. Clear and safe, but forgettable.`,
          `B, your roof: an illustrated version of the customer's own house. The most memorable, but expensive to make real for every roof, and weak at showing what comes next.`,
          `C, the sun's arc: the day as an arc with the night as a bar below the horizon. The best at showing the plan, but abstract on a grey winter day.`,
          `D combines them: A's structure, B's sense of a real home as a generic isometric house that's believable to build, and C's plan as a strip from now until tomorrow morning. The energy hub from v1, with the house at the centre and every connection able to flow either way, became the hero, drawn with depth instead of flat lines.`
        ],
        images: [
          { src: '/img/eigen-app-v2/03-exploration-a-to-d.webp', caption: 'Home explored in four directions, midday and evening' }
        ]
      },
      {
        title: 'Home: now and next',
        paragraphs: [
          `A headline, the isometric house, and "Bis morgen früh": a strip showing which source will power the home until sunrise, with expensive hours marked above it. Two next items underneath, and that's it. History moved to Verlauf, so Home fits on one screen.`
        ],
        images: [
          { src: '/img/eigen-app-v2/04-home-states.webp', caption: 'Home in four states: midday, evening, January and night' }
        ]
      },
      {
        title: 'A headline system, not a headline',
        paragraphs: [
          `The sentence at the top is generated from the system state by rules in priority order, from "no data" to "the sun covers everything". The design has six core states. Building the prototype showed two more were needed: the battery charging from cheap grid power at night, and importing at a middling price with the battery resting. Without them, parts of a winter day had no sentence at all. At most one number per sentence, no exclamation marks, never blaming the user, and in the product it holds for five minutes so it never flickers.`
        ],
        images: [
          { src: '/img/eigen-app-v2/05-headline-system.webp', caption: 'Headline system' }
        ]
      },
      {
        title: 'Live: the same house across the day',
        paragraphs: [
          `The Live screen fills the width with the scene. Morning, now and an evening forecast show the house changing: the sun moves, the panels dim, the windows light up and the battery switches from charging to powering the home. Line width shows power and moving dots show direction, which fixes the ambiguity of v1's diagram.`
        ],
        images: [
          { src: '/img/eigen-app-v2/06-live-across-the-day.webp', caption: 'Live screen at 8:00, now and 21:40' }
        ]
      },
      {
        title: 'Dynamic electricity prices',
        paragraphs: [
          `Hourly tariffs are becoming normal in Germany, and they are hard to read. The price screen shows today's hours on one scale, but leads with the plan: when the battery fills for free, which expensive hours it will cover, and when the cheapest grid hours are. A "good moment" card turns this into one action: run the washing machine now.`
        ],
        images: [
          { src: '/img/eigen-app-v2/07-price-history-savings.webp', caption: 'Dynamic price, day history and savings' }
        ]
      },
      {
        title: 'Calm when something breaks',
        paragraphs: [
          `When the data stops, v2 says so plainly, reassures first ("Du verlierst dadurch kein Geld"), then gives three concrete steps and a promise: if it lasts more than a day, we contact you and your installer.`
        ],
        images: [
          { src: '/img/eigen-app-v2/08-anlage-and-outage.webp', caption: 'System screen when all is well and when the connection drops' }
        ]
      },
      {
        title: 'Onboarding that already knows you',
        paragraphs: [
          `EIGENSONNE already had each customer's address, system size and battery from the sales process. Onboarding starts there: "Wir kennen dein Dach schon." The customer confirms instead of typing, connects the data logger, picks a tariff, and lands on a live reveal of their system working for the first time.`
        ],
        images: [
          { src: '/img/eigen-app-v2/09-onboarding.webp', caption: 'Onboarding in four steps' }
        ]
      },
      {
        title: 'Dein Sonnenjahr',
        paragraphs: [
          `A yearly recap designed to be shared: the year's production as a sunburst, and the number of evenings the battery covered completely. For an installer, a happy customer sharing their numbers is the best kind of referral.`
        ],
        images: [
          { src: '/img/eigen-app-v2/10-sonnenjahr.webp', caption: 'Dein Sonnenjahr story cards' }
        ]
      },
      {
        title: 'Widgets',
        paragraphs: [
          `The same language at a glance: the house with live flows, the battery's runtime until morning, a lock-screen strip and two notifications, one for expensive hours and one weekly recap. In the prototype they sit in a gallery driven by the same snapshot as the app, so they change as you scrub through the day.`
        ],
        images: [
          { src: '/img/eigen-app-v2/11-widgets.webp', caption: 'Widgets' }
        ]
      },
      {
        title: 'The system behind it',
        bullets: [
          `Foundations: tokens for both themes, a type scale with tabular figures, a 24 px icon set, and rules for the isometric illustration and motion, so the scene can be redrawn without breaking the product.`,
          `Accessibility: real controls throughout, 44 px touch targets, a reduced-motion mode where flows show direction with arrows instead of moving dots, and text contrast checked in both themes by automated tests. The main screens score 100 in a Lighthouse accessibility audit.`,
          `A working prototype: one simulated energy model drives every screen. Scrub through a day and the headline, theme, flows and plan all update together.`,
          `Two scenarios and a few switches: a sunny May day and a cloudy January day, a dynamic tariff on or off, and an outage toggle that changes Home, the status pill and the system screen until "Verbindung prüfen" clears it. The demo runs in German and English and on phones.`,
          `Built to be trusted: the energy model is plain TypeScript with unit tests for the energy balance, the battery limits and the headline rules, because those are the parts most likely to break quietly. It is a static site with self-hosted fonts, no backend, no accounts and no tracking, and all data is simulated.`
        ],
        images: [
          { src: '/img/eigen-app-v2/12-foundations.webp', caption: 'Foundations' }
        ]
      },
      {
        title: 'How I would measure it',
        paragraphs: [
          `As an unreleased v2 there are no results to report, so these are the measures I would set for a release:`
        ],
        bullets: [
          `Fewer support contacts asking whether the system is working.`,
          `How often people open the app during expensive price hours, and whether grid use in those hours drops.`,
          `Onboarding completion and time to first live data.`,
          `Sonnenjahr shares and the referrals that follow them.`
        ]
      },
      {
        title: 'Reflection',
        paragraphs: [
          `v1 taught me that monitoring is a trust product. v2 is what I would do with that lesson now: decide what the user needs to know before deciding what to show, make the system explain itself in plain language, and design the hard cases (a grey January day, an empty battery at 3 am, a lost connection) as carefully as the sunny screenshot.`
        ]
      }
    ]
  },

  'solar-designer': {
    title: 'Solar Design Studio',
    subtitle: 'v2 concept for a solar sales and planning tool',
    summary: 'A fresh concept for the solar design tool I shipped at EIGENSONNE: one plan checked live against installation rules, shown as a dense workspace for planners and a calm, answer-first view for the customer.',
    year: '2026',
    status: 'v1 in active use · v2 unreleased concept',
    role: 'Product Designer (v1) · concept by me',
    timeline: 'v1 2023 · concept 2026',
    tools: ['Figma', 'React', 'Salesforce', 'Storybook', 'Prototyping'],
    company: 'EIGENSONNE',
    platform: 'Web and tablet, inside the CRM',
    scope: 'Product strategy, interaction model, UX, UI, design system',
    outcomeTitle: 'Solar Design Studio v2: one plan, two conversations',
    heroImage: { src: '/img/solar-designer-v2/01-hero-planner-and-tablet.webp', alt: 'Solar Design Studio v2: the planner workspace and the customer view on a tablet' },
    brief: `Sales reps and planners shared one tool but not one truth. Reps could sell layouts that planners later had to redraw, and customers watched someone operate software instead of seeing their own home. v2 treats the plan as the product: one plan, checked live against installation rules, shown through two surfaces, a dense workspace for planners and a calm, answer-first view for the customer. Error prevention moves to the moment of selling, and a rep can go from an address to a sendable, installable offer in one call.`,
    sections: [
      {
        title: 'Context',
        paragraphs: [
          `EIGENSONNE sold premium residential solar, mostly through video calls and home visits. Every sale depended on a design step: someone had to place panels on the customer's roof, choose an inverter and battery, and turn that into a price.`,
          `I designed the first Solar Design Studio in 2023, about two years after moving from front-end engineering into product design. It lived inside Salesforce, loaded straight from the customer record, and had a simple mode for customer calls and a full mode for planners. It worked: fewer planning errors, more calls converting, a shorter time to sale and better NPS.`,
          `Looking at it now, I can also see where it was an interface answer to a system problem. This concept is what I would design today.`
        ]
      },
      {
        title: 'What v1 got right, and where it fell short',
        paragraphs: [
          `v1 had good instincts. Loading from the CRM record removed retyping, two modes acknowledged two very different users, and the full-screen layout kept attention on the roof. Looking again:`
        ],
        bullets: [
          `The photo was the hero, but not the truth. Panels drawn onto a facade photo looked convincing, but a perspective photo can't be measured. Planners often redrew layouts from scratch.`,
          `Two modes, two tools. Simple and full mode were separate interfaces, so a change made in front of the customer didn't always survive into planning.`,
          `Errors were found late. Setbacks, fire wall distances and string limits were checked after the call, when the customer already had a number in their head.`,
          `Variations without a decision. We could generate several designs quickly, but nothing helped a rep compare them or explain why one was better.`,
          `Interface over home. In customer mode the customer still looked at accordions of components rather than at their house and what it would do for them.`
        ],
        images: [
          { src: '/img/solar-designer-v2/02-v1-before.webp', caption: 'v1 with four annotations' }
        ]
      },
      {
        title: "The job isn't drawing panels",
        paragraphs: [
          `The tool's real job is getting to a plan that is sellable and installable at the same time, ideally within one conversation. That changed the question from "how do we make drawing easier?" to "how do we make an uninstallable plan impossible to sell?"`,
          `Two people use the tool for very different reasons. The rep needs speed, confidence and a story. The planner needs precision and a record of every decision. Both work on the same plan, so the plan became the core of the product and every screen became a view of it.`
        ]
      },
      {
        title: 'Principles for v2',
        bullets: [
          `One plan, many views. Planner workspace, customer view and offer all read and write the same plan. Nothing is copied between modes.`,
          `Constraints are material. Installation rules shape what can be placed, live, instead of arriving as errors after the call.`,
          `Show confidence. Anything detected automatically says how sure it is, and stays marked until a person confirms it.`,
          `Answer first for the customer. Lead with what the system will do for this household. The hardware list is one tap away.`,
          `Hand over, don't throw over. The offer leaves with everything planning needs, and says clearly what is still open.`
        ]
      },
      {
        title: 'Start from the address, not a blank roof',
        paragraphs: [
          `The customer record already holds the address, annual consumption and notes from the first contact. The studio opens on aerial imagery and an elevation model, detects roof planes with their pitch and orientation, and marks obstructions like chimneys and skylights. The rep keeps talking while it reads.`,
          `Every detection carries a confidence level. Anything below high becomes a small confirm task, settled on the call with a photo from the customer. The facade photo from v1 survives, but as evidence rather than as the drawing surface.`
        ],
        images: [
          { src: '/img/solar-designer-v2/03-reading-and-capture.webp', caption: 'Reading the roof, then the roof detected with one item to confirm' }
        ]
      },
      {
        title: 'Three options, each with a reason',
        paragraphs: [
          `Instead of a pile of generated variations, the studio proposes three options along one axis the customer understands: how independent do you want to be? Each is checked against every installation rule before it's shown.`,
          `The recommended option carries a short, rule-based reason built from what we already know: their consumption, a planned electric car, the limits of the roof. Underneath, one chart answers the question customers always ask next: what about winter?`
        ],
        images: [
          { src: '/img/solar-designer-v2/04-compare.webp', caption: 'Three valid options on one axis, with the month-by-month picture underneath' }
        ]
      },
      {
        title: "A workspace that won't let you build the wrong thing",
        paragraphs: [
          `The planner surface is dense on purpose. Modules snap to valid zones only, and keep-out areas (roof edges, fire wall distance, the skylight) are drawn on the roof instead of listed in a dialog. Strings are coloured in place, so layout and electrical design become one activity.`,
          `A live checks panel separates what blocks installation from what only costs yield, and shows that cost in kWh per year. Shade is checked at the moments that matter, a winter morning or a summer evening, rather than played back like a timeline. Overrides are possible, but each one needs a reason and is flagged for review.`
        ],
        images: [
          { src: '/img/solar-designer-v2/05-planner.webp', caption: 'Keep-out zones, strings in place, a refused placement and the sun and shade card' }
        ]
      },
      {
        title: 'The customer sees their home, not the tool',
        paragraphs: [
          `On a tablet at the kitchen table, or shared during a video call, the customer sees their own house with panels on it and one sentence that answers the question they actually have. The controls cover the decisions that matter to them: battery, wallbox, buy or rent.`,
          `Every change recalculates against the same rules, so nothing a rep shows in the room can turn into a redraw later. On a call, the rep can point at the house while the customer follows on their own screen.`
        ],
        images: [
          { src: '/img/solar-designer-v2/06-present-tablet-and-call.webp', caption: 'On a tablet for home visits, and shared on a video call' }
        ]
      },
      {
        title: 'An offer that knows what is still open',
        paragraphs: [
          `Sending the offer writes the plan, the price and a readiness check back to the CRM opportunity. Open items are visible to everyone (a missing photo of the meter cabinet, an override waiting for review), so the planner starts from a clear picture rather than a phone call.`,
          `When the customer accepts, the handover completes on its own: a named planner, a provisional installation week and the grid registration submitted. The customer's confirmation repeats the same promise, and the rep has nothing left to chase.`
        ],
        images: [
          { src: '/img/solar-designer-v2/07-offer-and-handover.webp', caption: 'Offer sent with one item open, then accepted and handed over' }
        ]
      },
      {
        title: 'Decisions and trade-offs',
        bullets: [
          `Aerial first, photo second. Aerial data can be measured and is ready before the first call. Photos are better for details like the meter cabinet. Using each for what it does well removes most redrawing.`,
          `Guardrails with an escape hatch. Hard limits for reps, overrides with a reason for planners. Locking everything down would have pushed edge cases back into spreadsheets.`,
          `No free 3D editing. A 3D roof is impressive, but most of the value comes from correct measurements. The planner gets a top-down plan and the customer an illustrated house: cheaper to build and easier to trust.`,
          `Three options, not ten. More choice slows a call down. Three options on one axis give the rep a clear recommendation and the customer a real choice.`
        ]
      },
      {
        title: 'The system behind it',
        bullets: [
          `Quiet chrome, meaningful colour. The planner works in a dark graphite with a hint of petrol and a single steel-blue accent, so the roof and the energy colours carry the meaning: sun yellow for generation, green for battery, orange for cost and warnings, the same as EIGENAPP v2. Customer screens move to warm paper with the same accent.`,
          `One brand, two sizes. The EIGENSONNE wordmark leads in the tool; the rounded house from EIGENAPP stands in wherever space is tight, so customers recognise it later in the app.`,
          `Plan states as tokens. Detected, confirmed, override and blocked each have a colour, an icon and a text label, so meaning never depends on colour alone.`,
          `Accessibility: real controls throughout, keyboard placement and nudging for modules, 44 px targets on the tablet view, and contrast checked in both themes.`
        ]
      },
      {
        title: 'How I would measure it',
        paragraphs: [
          `As an unreleased concept there are no results to report, so these are the measures I would set for a release:`
        ],
        bullets: [
          `Share of sold plans changed by planners after the call, and by how much.`,
          `Time from first call to sent offer, and offers sent during the first call.`,
          `Close rate of calls that use the customer view against those that don't.`,
          `Installation issues traced back to the design step.`
        ]
      },
      {
        title: 'Reflection',
        paragraphs: [
          `v1 taught me how much of a sale depends on one screen. Two years into product design, I solved for the interface: make drawing easy, make it look premium. Now I start from the system: what has to be true for a plan to be both sold and built, who needs to trust it, and where the errors come from. The screens follow from that.`,
          `All screens use fictional customer, product and price data.`
        ]
      }
    ]
  }
};
