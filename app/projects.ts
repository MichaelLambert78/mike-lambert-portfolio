// Public portfolio content.
//
// App and dashboard screens show SAMPLE data. Real project data is private and
// must never be committed to this public repo. Screenshots of public client
// pages (Gala Productions, Mariah Films) are the only real screens.
// Results are qualitative on purpose: no invented figures.

export type CapabilityId =
  | "product"
  | "data"
  | "automation"
  | "api-mobile"
  | "ops"
  | "research"
  | "client";

export type Capability = {
  id: CapabilityId;
  name: string;
  summary: string;
};

export const capabilities: Capability[] = [
  { id: "product", name: "Product and UX design", summary: "Turning a messy workflow into screens people use daily." },
  { id: "data", name: "Data modeling", summary: "Entities, states and history that keep the interface simple." },
  { id: "automation", name: "Workflow automation", summary: "Ingestion, matching and scoring that remove repetitive work." },
  { id: "api-mobile", name: "APIs and mobile", summary: "Versioned APIs and a native iOS companion." },
  { id: "ops", name: "Self-hosting and operations", summary: "Containers, tunnels, backups and monitoring I run myself." },
  { id: "research", name: "Research and UX review", summary: "Playtest data, simulation and audits that decide what gets built." },
  { id: "client", name: "Client delivery", summary: "From a client's brief to a site they can maintain." },
];

export type Feature = {
  label: string;
  title: string;
  body: string;
  preview: PreviewKind;
};

export type Decision = { title: string; body: string };

export type Result = { value: string; label: string };

export type PreviewKind =
  | "known-state-dashboard"
  | "known-state-queue"
  | "known-state-flow"
  | "job-watch-dashboard"
  | "job-watch-queue"
  | "job-watch-flow"
  | "home-ledger-desktop"
  | "home-ledger-cycle"
  | "home-ledger-allocations"
  | "questbound-play"
  | "questbound-fight"
  | "questbound-hero"
  | "questbound-review"
  | "questbound-map"
  | "questbound-world"
  | "mariah-inquiries"
  | "mariah-home"
  | "mariah-work"
  | "mariah-project"
  | "mariah-pricing"
  | "mariah-booking"
  | "mariah-delivery"
  | "gala-compare"
  | "gala-final"
  | "gala-structure";

export type Project = {
  slug: string;
  name: string;
  category: string;
  status: string;
  summary: string;
  tagline: string;
  role: string;
  timeline: string;
  platform: string;
  stack: string[];
  capabilities: CapabilityId[];
  hero: PreviewKind;
  tint: "sand" | "mist";
  challenge: string[];
  approach: string[];
  features: Feature[];
  decisions?: Decision[];
  before: string[];
  after: string[];
  results: Result[];
  demoUrl?: string;
  linkLabel?: string;
};

// Client work first, then business tools, then personal projects.
export const projects: Project[] = [
  {
    slug: "mariah-films",
    name: "Mariah Films",
    category: "Web build + automation",
    status: "Live site",
    summary: "A custom portfolio site for a photographer and videographer, with the inquiry desk built in.",
    tagline:
      "A custom website for a photography, video and design business. It shows the work, answers the price question, takes inquiries and bookings, and gives the owner one private place to run it all.",
    role: "Design, build, operate",
    timeline: "November to December 2026",
    platform: "WordPress, self-hosted",
    stack: ["WordPress", "PHP", "JavaScript", "n8n", "PostgreSQL"],
    capabilities: ["product", "data", "automation", "ops", "client"],
    hero: "mariah-home",
    tint: "sand",
    challenge: [
      "Mariah Films covers photography, video, theatre and graphic design. The earlier site ran on an off-the-shelf theme, and one project can involve several of those at once.",
      "The new site had to let the images lead, tell visitors what things cost, and make it easy to get in touch. It also had to be simple to run, because the owner is usually behind a camera and not at a desk.",
    ],
    approach: [
      "I built a custom WordPress theme and a companion plugin. The theme controls how the site looks. The plugin holds the projects, galleries and credits, so the design can change later without touching the work itself.",
      "Each section was reviewed on a private test copy before it went live. Then I connected the contact form to an automated workflow, so an inquiry is saved and the owner is alerted without anyone copying details around.",
    ],
    features: [
      {
        label: "Portfolio",
        title: "Every project, easy to find",
        body: "The Work page holds the full archive. Visitors can search it, sort it, or filter by photography, video, theatre or graphic design.",
        preview: "mariah-work",
      },
      {
        label: "Project pages",
        title: "Photos shown whole, not cropped",
        body: "Each project gets its own page with the story, a gallery that keeps every photo's full shape, and a full-screen viewer. Video, design work, theatre details and credits appear only when a project has them.",
        preview: "mariah-project",
      },
      {
        label: "Pricing",
        title: "Answers before the first email",
        body: "Services, rates and what is included are on one page, so people get in touch already knowing roughly what a job costs.",
        preview: "mariah-pricing",
      },
      {
        label: "Booking",
        title: "Two clear ways to start",
        body: "Visitors can send an inquiry or book a time. Booking offers a 15-minute video call, a 30-minute session or a 1-hour session, and each one opens its own scheduling page.",
        preview: "mariah-booking",
      },
      {
        label: "Inquiries",
        title: "Nothing gets lost after Send",
        body: "The form is checked, repeat submissions are caught, and the inquiry is saved. The owner gets an email and a Discord alert, then follows each one from New to Booked or Completed on a private dashboard.",
        preview: "mariah-inquiries",
      },
      {
        label: "Client delivery",
        title: "Finished work, one private link",
        body: "Photos and graphics go into a protected gallery for that client to view and download, with an expiry date if needed.",
        preview: "mariah-delivery",
      },
    ],
    decisions: [
      {
        title: "Large photos take care of themselves",
        body: "The site accepts camera files up to 40 MB, then resizes and converts them for the web. There is no separate step to remember before uploading.",
      },
      {
        title: "The homepage is chosen by hand",
        body: "The owner picks which projects appear and in what order. The newest job is not always the best first impression.",
      },
      {
        title: "Visitor stats without tracking people",
        body: "The private dashboard shows page views and popular projects. It stores totals only, with no visitor profiles or IP addresses.",
      },
    ],
    before: ["Off-the-shelf theme", "Inquiry details copied by hand", "Photos resized before uploading"],
    after: ["Custom design built around the work", "Inquiries saved, with alerts sent", "Photos resized automatically"],
    results: [
      { value: "60 projects", label: "in one searchable archive" },
      { value: "4 disciplines", label: "photography, video, theatre and graphic design" },
      { value: "1 dashboard", label: "for projects, inquiries, scheduling, stats and deliveries" },
    ],
    demoUrl: "https://mariahfilms.waffle-cloud.com/",
    linkLabel: "View live site",
  },
  {
    slug: "gala-productions",
    name: "Gala Productions",
    category: "Client web build",
    status: "Live client site",
    summary: "From a sparse wireframe to a maintainable production site.",
    tagline:
      "A complete visual and content rebuild for a New York event-production company, translated from a supplied wireframe into a polished, responsive WordPress site.",
    role: "Design and build",
    timeline: "2026",
    platform: "WordPress",
    stack: ["WordPress", "WPBakery", "HTML", "CSS", "Responsive UX"],
    capabilities: ["product", "client"],
    hero: "gala-compare",
    tint: "mist",
    challenge: [
      "The client supplied a sparse wireframe. They needed a production site with a stronger visual hierarchy, clearer service paths and venue discovery, which they could maintain themselves.",
    ],
    approach: [
      "Translate the wireframe at high fidelity, then build an editorial system in WordPress so the client can add venues and services without a developer.",
    ],
    features: [
      {
        label: "Wireframe to site",
        title: "A sketch became a brand",
        body: "High-fidelity responsive translation of the supplied wireframe, with stronger hierarchy and service paths.",
        preview: "gala-compare",
      },
      {
        label: "Content system",
        title: "Built for the client to run",
        body: "Venue architecture, service galleries and performance tuning, followed by a clean handoff.",
        preview: "gala-structure",
      },
    ],
    before: ["Sparse planning wireframe", "No clear service paths", "Hard to update"],
    after: ["Polished responsive site", "Venue discovery and galleries", "Client-editable content"],
    results: [
      { value: "Live", label: "production client site" },
      { value: "Responsive", label: "built for phone, tablet and desktop" },
      { value: "Handoff", label: "client maintains it" },
    ],
    demoUrl: "https://gala-productions.com/",
    linkLabel: "View live site",
  },
  {
    slug: "known-state",
    name: "Known State",
    category: "Business operations",
    status: "Live demo",
    summary: "Receipts, matching and a review queue that closes the books.",
    tagline:
      "A self-hosted command center that turns receipts, sales and bank records into one review-driven financial workflow.",
    role: "Design, build, operate",
    timeline: "2026",
    platform: "Web, self-hosted",
    stack: ["Python", "Flask", "SQLite", "Docker", "Google APIs"],
    capabilities: ["product", "data", "automation", "ops"],
    hero: "known-state-dashboard",
    tint: "sand",
    challenge: [
      "Expenses, receipts and sales lived in different places: email, paper and bank exports. Reconciling them meant copying rows into a spreadsheet and eyeballing for duplicates.",
      "Done meant one place where every record lands, gets matched, and is approved before it touches the books.",
    ],
    approach: [
      "Ingest everything first, then match automatically. A person approves each change, so the numbers stay trustworthy.",
      "Categories were modelled on how a tax preparer reads them, so reporting falls out of daily use.",
    ],
    features: [
      {
        label: "Review queue",
        title: "Approve a month in minutes",
        body: "Receipts are matched to transactions by amount, date window and merchant. Matched items approve in one batch; anything uncertain is held.",
        preview: "known-state-queue",
      },
      {
        label: "Ingestion",
        title: "Receipts arrive on their own",
        body: "Email receipts, uploads and exports are parsed, normalised and de-duplicated before anyone looks at them.",
        preview: "known-state-flow",
      },
    ],
    before: ["Receipts in several places", "Spreadsheet reconciliation", "Duplicates found at tax time"],
    after: ["One inbox-fed review queue", "Automatic matching, human approval", "Duplicates held before they book"],
    results: [
      { value: "Review-first", label: "nothing reaches the books without approval" },
      { value: "Auto-matched", label: "receipts linked to transactions automatically" },
      { value: "Tax-ready", label: "categories that map to how an accountant reads them" },
    ],
    demoUrl: "https://knownstate-demo.waffle-cloud.com/",
    linkLabel: "Try the demo",
  },
  {
    slug: "job-watch",
    name: "Job Watch",
    category: "Search automation",
    status: "Private production",
    summary: "Noisy feeds in, a ranked and learnable pipeline out.",
    tagline:
      "A focused job-search workspace that converts noisy feeds into a prioritised pipeline that learns from every decision.",
    role: "Design, build, operate",
    timeline: "2026",
    platform: "Web, self-hosted",
    stack: ["Python", "SQLite", "Docker", "Automation"],
    capabilities: ["product", "data", "automation", "ops"],
    hero: "job-watch-dashboard",
    tint: "mist",
    challenge: [
      "Job listings arrive from many sources, full of duplicates and poor fits. Searching by hand every day was slow and nothing was learned from past decisions.",
    ],
    approach: [
      "Normalise and de-duplicate every source into one model, score each lead with explicit rules, and record why each one was kept or dropped.",
    ],
    features: [
      {
        label: "Priority queue",
        title: "The best fits rise to the top",
        body: "Rule-based scoring ranks each opportunity, so review starts with the strongest matches.",
        preview: "job-watch-queue",
      },
      {
        label: "Pipeline",
        title: "From lead to outcome in one place",
        body: "Application status, notes and rejection feedback stay attached to each lead and feed back into scoring.",
        preview: "job-watch-flow",
      },
    ],
    before: ["Many tabs, many sources", "Same listing seen repeatedly", "Decisions forgotten"],
    after: ["One de-duplicated feed", "Scored, prioritised queue", "Every decision recorded"],
    results: [
      { value: "One feed", label: "every source normalised and de-duplicated" },
      { value: "Scored", label: "rule-based ranking puts the best fits first" },
      { value: "Remembered", label: "every decision and rejection reason recorded" },
    ],
  },
  {
    slug: "homeledger",
    name: "HomeLedger",
    category: "Household planning",
    status: "Private production",
    summary: "Cash-flow planning around pay cycles, not months.",
    tagline:
      "A desktop-first cash-flow planner built around the way bills and income actually move through a household, with a native iOS companion for checking in on the go.",
    role: "Design, build, operate",
    timeline: "2026",
    platform: "Desktop web + iOS companion",
    stack: ["Flask", "SQLite", "Docker", "Cloudflare", "Swift"],
    capabilities: ["product", "data", "api-mobile", "ops"],
    hero: "home-ledger-desktop",
    tint: "sand",
    challenge: [
      "Calendar-month budgets did not match how money actually moves. Bills fall between paydays, so the real question is what is available until the next one.",
    ],
    approach: [
      "Model the budget around two bill-pay cycles a month and calculate available cash per cycle. The desktop app is where the planning happens: one screen per cycle with income, bills, allocations and what is left to apply.",
      "Everything goes through a versioned API, so the iOS companion shows the same numbers as the desktop.",
    ],
    features: [
      {
        label: "Cycle view",
        title: "What's available until payday",
        body: "Each cycle gets one desktop screen: known income, bills, fixed allocations and available cash across the top, with the detail underneath.",
        preview: "home-ledger-cycle",
      },
      {
        label: "Allocations",
        title: "Every cycle, the same commitments",
        body: "Savings, spending money and paybacks are set aside each cycle, with payments recorded against them and payback balances counted down. A native iOS companion reads the same API for quick checks.",
        preview: "home-ledger-allocations",
      },
    ],
    before: ["Monthly budget that never matched", "Bills tracked in a spreadsheet", "No single view of a pay period"],
    after: ["Pay-cycle planning", "Recurring activity tracked automatically", "Native iOS companion"],
    results: [
      { value: "2", label: "pay cycles modelled per month" },
      { value: "Versioned API", label: "web and iOS share one contract" },
      { value: "Desktop-first", label: "planning on a big screen, checks on the phone" },
    ],
  },
  {
    slug: "questbound",
    name: "Questbound",
    category: "Playable web game",
    status: "Beta",
    summary: "A playable old-school RPG with real dice and permadeath.",
    tagline:
      "A playable web game: an old-school text RPG with real d20 dice, a sarcastic narrator, and heroes who stay dead. Built on a reusable engine so new campaigns arrive as content. Currently in beta.",
    role: "Design, build, write, operate",
    timeline: "2026 · in beta",
    platform: "Web, self-hosted",
    stack: ["Python", "Flask", "SQLite", "JSON content", "Jinja"],
    capabilities: ["product", "data", "ops", "research"],
    hero: "questbound-play",
    tint: "mist",
    challenge: [
      "Make a tabletop-style RPG that anyone can play in a browser in a few minutes: plain choices, real d20 rolls you can see, classes that play differently, progression from level 1 to 20, and death that is permanent.",
      "It had to be an engine rather than one game, so new worlds arrive as content without rewriting the application, and it had to feel like a game rather than a website.",
    ],
    approach: [
      "Wrote the rules first: an XP curve to level 20, stat points, proficiency tiers and visible natural d20 rolls. Built a Flask engine that reads campaigns, quests and branching story steps from JSON, kept apart from the code, and wrote the story to a one-page narrator voice guide.",
      "Anyone can try it as a guest; saving a hero takes an invite code. Releases are small and versioned, each with a plain-language changelog and regression tests for combat balance.",
      "When early playtesters left quickly, ran a read-only, AI-assisted second-opinion review and began rebuilding the play experience around what it found. That rebuild is still in progress.",
    ],
    features: [
      {
        label: "Play",
        title: "Choose, roll, live with it",
        body: "Every scene offers a few plain choices. Risky ones roll a d20 plus your stats, the roll is shown in the story log, and a game-show-host narrator reacts to what you did. Spooky first, joke last.",
        preview: "questbound-play",
      },
      {
        label: "World",
        title: "A place worth exploring",
        body: "Every quest has its own painted scene, from lantern-lit roads to overgrown ruins, battles and spellcraft. The art sets the mood before the narrator says a word, and it holds up on a phone as well as a big screen.",
        preview: "questbound-world",
      },
      {
        label: "Heroes",
        title: "Classes, gear and a life worth protecting",
        body: "A guided creator for class, portrait and name. Warrior, Wizard and Hunter each have their own abilities, plus eight equipment slots, loot tiers, a village merchant and progression to level 20. A fallen hero stays fallen.",
        preview: "questbound-hero",
      },
      {
        label: "Visible odds",
        title: "Combat where decisions beat luck",
        body: "Every fight action shows the stat, the number you need and your real chance. Both d20 rolls spin on screen and stay in the log, so a loss is a decision you can learn from.",
        preview: "questbound-fight",
      },
      {
        label: "Story engine",
        title: "Campaigns as content, checked like code",
        body: "Campaigns, quests and branches live in JSON. The First Light is complete, with five quests from The Old Road to its final boss; more campaigns are planned. A story map catches unreachable steps and choices that change nothing.",
        preview: "questbound-map",
      },
      {
        label: "Second opinion",
        title: "Find out why players quit",
        body: "A ranked review of playtest behaviour, simulated fight odds, every screen on desktop and phone, and the story graph. Most players left through friction and hidden odds, not difficulty, which set the order of the rebuild.",
        preview: "questbound-review",
      },
    ],
    before: ["Rules on paper, one hard-coded quest", "Combat odds hidden behind flavour text", "Story bugs invisible until played"],
    after: ["Playable beta with guest play", "Odds and dice shown on every action", "One complete campaign, story graph checked"],
    results: [
      { value: "Playable beta", label: "try it as a guest, save with an invite code" },
      { value: "One campaign", label: "The First Light complete, more planned on the same engine" },
      { value: "Shipped often", label: "small releases, each in a plain-language changelog" },
    ],
    demoUrl: "https://questbound.waffle-cloud.com/",
    linkLabel: "Play the beta",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
