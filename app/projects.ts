// Public portfolio content.
//
// Every screen, figure and record shown on the site is SAMPLE data. Real
// project data is private and must never be committed to this public repo.
// Results are qualitative on purpose: no invented figures.

export type CapabilityId =
  | "product"
  | "data"
  | "automation"
  | "api-mobile"
  | "ops"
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
  { id: "client", name: "Client delivery", summary: "From a client's brief to a site they can maintain." },
];

export type Feature = {
  label: string;
  title: string;
  body: string;
  preview: PreviewKind;
};

export type Result = { value: string; label: string };

export type PreviewKind =
  | "known-state-dashboard"
  | "known-state-queue"
  | "known-state-flow"
  | "job-watch-queue"
  | "job-watch-flow"
  | "home-ledger-phone"
  | "home-ledger-cycle"
  | "gala-compare"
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
  before: string[];
  after: string[];
  results: Result[];
  demoUrl?: string;
  linkLabel?: string;
};

export const projects: Project[] = [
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
    hero: "job-watch-queue",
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
      "A cash-flow planner built around the way bills and income actually move through a household, with a native iOS companion.",
    role: "Design, build, operate",
    timeline: "2026",
    platform: "Web + iOS",
    stack: ["Flask", "SQLite", "Docker", "Cloudflare", "Swift"],
    capabilities: ["product", "data", "api-mobile", "ops"],
    hero: "home-ledger-phone",
    tint: "sand",
    challenge: [
      "Calendar-month budgets did not match how money actually moves. Bills fall between paydays, so the real question is what is available until the next one.",
    ],
    approach: [
      "Model the budget around two pay cycles a month, calculate available cash per cycle, and expose it through a versioned API that the iOS app shares with the web.",
    ],
    features: [
      {
        label: "Cycle view",
        title: "What's available until payday",
        body: "Balances, upcoming bills and allocations combine into one available-cash figure for the current and next cycle.",
        preview: "home-ledger-cycle",
      },
      {
        label: "iOS companion",
        title: "The same answer in your pocket",
        body: "A native Swift app reads the same versioned API, so web and phone never disagree.",
        preview: "home-ledger-phone",
      },
    ],
    before: ["Monthly budget that never matched", "Bills tracked in a spreadsheet", "No mobile view"],
    after: ["Pay-cycle planning", "Recurring activity tracked automatically", "Native iOS companion"],
    results: [
      { value: "2", label: "pay cycles modelled per month" },
      { value: "Versioned API", label: "web and iOS share one contract" },
      { value: "Web + iOS", label: "one source of truth" },
    ],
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
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
