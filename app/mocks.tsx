// App mockups styled after the real products. Every name, amount and record
// here is invented sample data; never copy values from real screenshots.

function Sample({ className = "" }: { className?: string }) {
  return <span className={`sample-tag ${className}`.trim()}>Sample data</span>;
}

/* ---------------- Known State (dark navy, blue accent) ---------------- */

const ksStats = [
  { label: "Gross revenue", value: "$18,400.00", note: "300 marketplace orders" },
  { label: "Marketplace net", value: "$9,950.00", note: "54% contribution margin" },
  { label: "Operating result", value: "$4,120.00", note: "After operating expenses", tone: "good" },
  { label: "Tracked cash result", value: "-$860.00", note: "After equipment purchases", tone: "bad" },
];

const ksJobs = [
  { name: "Email receipts", what: "Receipt email ingestion", every: "Every 15 minutes", counts: ["New 3", "Updated 0", "Unchanged 0"] },
  { name: "Marketplace A", what: "Orders and fees sync", every: "Every 30 minutes", counts: ["New 5", "Updated 1", "Unchanged 240"] },
  { name: "Supplier orders", what: "Purchase and expense sync", every: "Every 30 minutes", counts: ["New 1", "Updated 0", "Unchanged 0"] },
  { name: "Daily backup", what: "Database and receipt archive", every: "Daily at 3:00 AM", counts: [] },
];

function KsAutomation({ count }: { count: number }) {
  return (
    <div className="ks-panel">
      <div className="ks-panel-head"><span><b>Automation status</b><small>Background imports and sync</small></span><span className="ks-link">View history</span></div>
      <div className="ks-jobs">
        {ksJobs.slice(0, count).map((job) => (
          <div className="ks-job" key={job.name}>
            <div className="ks-job-head"><span><b>{job.name}</b><small>{job.what}</small></span><i className="ks-ok">Healthy</i></div>
            <small>{job.every}</small>
            <div className="ks-runs"><span><small>Last run</small>Today, 9:30 AM</span><span><small>Last successful</small>Today, 9:30 AM</span></div>
            {job.counts.length > 0 && <div className="ks-counts">{job.counts.map((c) => <i key={c}>{c}</i>)}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}

function KsChart() {
  // Two invented monthly series drawn as smooth-ish polylines.
  const gross = [2600, 1500, 1900, 2500, 1600, 1950, 1850, 2150, 2300, 2050, 2400, 2700];
  const net = [1600, 900, 1050, 1350, 950, 1050, 1100, 1200, 1300, 1150, 1350, 1500];
  const toPts = (series: number[]) => series.map((v, i) => `${20 + i * 40},${150 - (v / 3000) * 130}`).join(" ");
  return (
    <div className="ks-panel">
      <div className="ks-panel-head"><span><b>Business performance</b><small>Monthly gross revenue vs marketplace net</small></span><span className="ks-link">Open financials</span></div>
      <svg className="ks-chart" viewBox="0 0 480 160" preserveAspectRatio="none">
        {[20, 52, 85, 118, 150].map((y) => <line key={y} x1="20" x2="460" y1={y} y2={y} />)}
        <polyline className="gross" points={toPts(gross)} />
        <polyline className="net" points={toPts(net)} />
      </svg>
      <div className="ks-legend"><span><i className="gross" />Gross revenue</span><span><i className="net" />Marketplace net</span></div>
    </div>
  );
}

function KsAttention() {
  return (
    <div className="ks-panel">
      <div className="ks-panel-head"><span><b>Needs attention</b><small>Items that may require action</small></span></div>
      <div className="ks-row"><span><b>Review queue</b><small>Accounting reviews awaiting a decision</small></span><em>3</em></div>
      <div className="ks-row"><span><b>Product matches</b><small>Sales needing catalog matching</small></span><em>2</em></div>
      <div className="ks-row"><span><b>Advertising</b><small>Share of gross revenue</small></span><b>9.5%</b></div>
    </div>
  );
}

export function KnownStateDashboard({ large }: { large: boolean }) {
  return (
    <div className={`ks app-mock${large ? " is-large" : ""}`} aria-hidden="true">
      {large && (
        <aside className="ks-side">
          <div className="ks-logo"><i /> <span><b>KNOWN STATE</b><small>Know where your business stands.</small></span></div>
          <span className="on">Dashboard</span><span>Expenses</span><span className="sub">Receipts</span><span className="sub">Equipment</span><span>Sales</span><span className="sub">Products</span><span>Financials</span><span>Reports</span><span>Review queue</span>
        </aside>
      )}
      <div className="ks-main">
        <div className="ks-head">
          <span><small>Business overview</small><b>Sample business overview</b></span>
          {large ? <span className="ks-btn">+ Add expense</span> : <Sample />}
        </div>
        {large && <Sample className="on-dark" />}
        <div className="ks-stats">
          {ksStats.slice(0, large ? 4 : 2).map((s) => (
            <div key={s.label}><small>{s.label}</small><strong className={s.tone}>{s.value}</strong><span>{s.note}</span></div>
          ))}
        </div>
        <KsAutomation count={large ? 4 : 2} />
        {large && (
          <div className="ks-split">
            <KsChart />
            <KsAttention />
          </div>
        )}
      </div>
    </div>
  );
}

export function KnownStateQueue() {
  return (
    <div className="ks app-mock" aria-hidden="true">
      <div className="ks-main">
        <div className="ks-head"><span><small>Review queue</small><b>4 items to review</b></span><Sample /></div>
        <div className="ks-panel">
          <div className="ks-row"><span><b>Hardware store receipt</b><small>$84.20 · matched to card transaction</small></span><i className="ks-ok">Matched</i></div>
          <div className="ks-row"><span><b>Forwarded copy of #1042</b><small>Same content as an existing receipt</small></span><i className="ks-warn">Held</i></div>
          <div className="ks-row"><span><b>Software subscription</b><small>$29.00 · Software &amp; services</small></span><i className="ks-ok">Categorised</i></div>
          <div className="ks-row"><span><b>Office supplies</b><small>$46.75 · Supplies &amp; materials</small></span><i className="ks-ok">Categorised</i></div>
        </div>
        <div className="ks-actions"><span className="ks-btn">Approve matched</span><span className="ks-btn ghost">Review held</span></div>
      </div>
    </div>
  );
}

export function KnownStateFlow() {
  return (
    <div className="ks app-mock" aria-hidden="true">
      <div className="ks-main">
        <KsAutomation count={2} />
      </div>
    </div>
  );
}

/* ---------------- Job Watch (near-black, white pills) ---------------- */

function JwJob({ fit, score, title, company, place, comp, active = false }: { fit: "GOOD" | "POSSIBLE"; score: number; title: string; company: string; place: string; comp: string; active?: boolean }) {
  return (
    <div className="jw-card">
      <div className="jw-badges"><i className={fit === "GOOD" ? "good" : "maybe"}>{fit}</i><span>Score {score}</span><i className="applied">Applied</i><i className={active ? "good" : "off"}>{active ? "ACTIVE" : "INACTIVE"}</i></div>
      <b className="jw-title">{title}</b>
      <span className="jw-company">{company}</span>
      <div className="jw-facts"><span><small>Location</small>{place}</span><span><small>Work</small>Remote</span><span><small>Compensation</small>{comp}</span></div>
      <div className="jw-buttons"><span className="jw-pill solid">View job ↗</span><span className="jw-pill">Details</span></div>
    </div>
  );
}

export function JobWatchDashboard({ large }: { large: boolean }) {
  return (
    <div className={`jw app-mock${large ? " is-large" : ""}`} aria-hidden="true">
      <div className="jw-head">
        <span><small>Sample workspace</small><b>Job Watch</b><em>Automated discovery, ranking and application tracking.</em></span>
        {large ? <span className="jw-pill">Run scan now</span> : <Sample className="on-dark" />}
      </div>
      {large && <div className="jw-tabs"><span className="jw-pill">Inbox</span><span className="jw-pill">All jobs</span><span className="jw-pill">Analytics</span><Sample className="on-dark" /></div>}
      <div className="jw-stats">
        <div><b>3</b><small>Needs attention</small></div>
        <div><b>5</b><small>Applied / waiting</small></div>
        {large && <div><b>1</b><small>Interviews</small></div>}
        {large && <div><b>0</b><small>Offers</small></div>}
      </div>
      <JwJob fit="GOOD" score={92} title="Platform Engineer (Remote)" company="Example Robotics" place="US" comp="$120k – $140k" active />
      {large && <JwJob fit="POSSIBLE" score={74} title="Endpoint Automation Specialist" company="Sample Health Co" place="US" comp="$95k – $110k" />}
    </div>
  );
}

export function JobWatchExplorer() {
  return (
    <div className="jw app-mock" aria-hidden="true">
      <div className="jw-head"><span><b className="jw-h2">Job explorer</b><em>Search and filter current and past jobs.</em></span><Sample className="on-dark" /></div>
      <div className="jw-search"><span>Search jobs, companies, locations…</span><span className="jw-pill solid">Search</span></div>
      <div className="jw-filter"><small>View</small><span className="jw-pill solid">Current</span><span className="jw-pill">Archive</span></div>
      <div className="jw-filter"><small>Priority</small><span className="jw-pill">High 4</span><span className="jw-pill">Good 12</span><span className="jw-pill">Possible 30</span></div>
      <div className="jw-filter"><small>Work style</small><span className="jw-pill solid">Any</span><span className="jw-pill">Hybrid</span><span className="jw-pill">Remote</span></div>
      <div className="jw-filter"><small>My status</small><span className="jw-select">Applied ▾</span><span className="jw-note">Rejection reason logged</span></div>
    </div>
  );
}

/* ---------------- Questbound (dark plum, gold, serif) ---------------- */

const questboundScenes = [
  { src: "/questbound/exploration.webp", w: 1000, h: 667, label: "EXPLORE" },
  { src: "/questbound/combat.webp", w: 1000, h: 563, label: "FIGHT" },
  { src: "/questbound/magic.webp", w: 1000, h: 563, label: "CAST" },
];

export function QuestboundWorld() {
  return (
    <div className="qbx app-mock" aria-label="Questbound scene artwork">
      <div className="qbx-top"><span className="qbx-logo">QUESTBOUND</span><span className="qbx-nav"><span>Scenes</span></span></div>
      <div className="qbx-scenes">
        {questboundScenes.map((scene) => (
          <figure className="qbx-art" key={scene.src}>
            <img src={scene.src} alt={`Questbound ${scene.label.toLowerCase()} scene`} loading="lazy" width={scene.w} height={scene.h} />
            <figcaption>{scene.label}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

export function QuestboundPlay({ large }: { large: boolean }) {
  return (
    <div className={`qbx app-mock${large ? " is-large" : ""}`} aria-hidden="true">
      <div className="qbx-top"><span className="qbx-logo">QUESTBOUND</span><span className="qbx-nav"><span>My heroes</span><span>Sign out</span></span></div>
      <figure className="qbx-art">
        <img src="/questbound/old-road.webp" alt="" loading="lazy" width={1400} height={467} />
        <figcaption>THE OLD ROAD</figcaption>
      </figure>
      <div className="qbx-grid">
        <div className="qbx-story">
          <small className="qbx-kicker">A TEXT ADVENTURE WITH REAL DICE</small>
          <p>A signpost points two ways. One of them is lying. The fog does not say which.</p>
          <span className="qbx-choice">› Follow the river path</span>
          <p>The ground is soft and the water is loud. Something in the reeds keeps pace with you.</p>
          <span className="qbx-choice">› Leap the fallen log</span>
          <span className="qbx-roll">d20 13 + 2 = 15 vs 12 · <b>MADE IT</b></span>
          <div className="qbx-rewards"><i className="xp">+25 XP</i><i>+8 gold</i><Sample className="on-dark" /></div>
        </div>
      </div>
    </div>
  );
}

export function QuestboundFight() {
  return (
    <div className="qbx app-mock" aria-hidden="true">
      <div className="qbx-foe">
        <span><small className="qbx-kicker">ELITE</small><b>Lantern Keeper</b><em>Hits you on 11+ · 4–7 damage</em></span>
        <div className="qbx-hp"><i style={{ width: "58%" }} /></div>
      </div>
      <div className="qbx-log">
        <span>You d20 14 + 3 = 17 vs 15 · <b className="hit">HIT</b> · 6 damage</span>
        <span>Foe d20 9 + 3 = 12 vs 11 · <b className="ouch">HIT</b> · 4 damage</span>
        <em>“That one stung. The audience gasped politely.”</em>
      </div>
      <div className="qbx-dock">
        <span><b>Quick Strike</b><small>DEX · 12+ · 45%</small></span>
        <span><b>Guard</b><small>CON · 10+ · 55%</small></span>
        <span><b>Drink potion</b><small>+25 HP</small></span>
        <span className="off"><b>Flee</b><small>Not here</small></span>
      </div>
      <Sample className="on-dark" />
    </div>
  );
}

export function QuestboundHero() {
  return (
    <div className="qbx app-mock" aria-hidden="true">
      <div className="qbx-sheet-head"><span className="qbx-portrait" /><span><b>Sample Hero</b><small className="qbx-kicker">WIZARD · LEVEL 4</small></span><Sample className="on-dark" /></div>
      <div className="qbx-bars">
        <span><small>HP 28 / 34</small><i><b style={{ width: "82%" }} /></i></span>
        <span><small>XP 520 / 700</small><i className="xp"><b style={{ width: "74%" }} /></i></span>
      </div>
      <div className="qbx-gear">
        <span><small>WEAPON</small>Ashwood Staff</span>
        <span><small>CHEST</small>Traveller&apos;s Robe</span>
        <span><small>RING</small>Ember Band</span>
        <span><small>GOLD</small>146</span>
      </div>
    </div>
  );
}

export function QuestboundReview() {
  return (
    <div className="qbx app-mock" aria-hidden="true">
      <small className="qbx-kicker">SECOND OPINION · FINDINGS</small>
      <div className="qbx-findings">
        <span><i>P0</i>First real choice is too many screens away</span>
        <span><i>P0</i>Combat odds are hidden behind flavour text</span>
        <span><i className="p1">P1</i>Early elite fight is too swingy</span>
        <span><i className="p2">P2</i>Choices that change nothing</span>
      </div>
      <Sample className="on-dark" />
    </div>
  );
}

export function QuestboundMap() {
  return (
    <div className="qbx app-mock" aria-hidden="true">
      <small className="qbx-kicker">STORY MAP</small>
      <div className="qbx-map">
        <span>Road at dusk</span><i>→</i><span>Signpost</span><i>→</i><span>Bridge</span><i>→</i><span className="gold">Village</span>
      </div>
      <div className="qbx-findings">
        <span><i className="p1">!</i>Unreachable nodes flagged</span>
        <span><i className="p1">!</i>Story flags never read</span>
      </div>
      <Sample className="on-dark" />
    </div>
  );
}

/* ---------------- Mariah Films (warm ivory, charcoal, muted gold) ---------------- */

const mfInquiries = [
  { name: "Sample Theatre Co.", what: "Photography · Spring production", when: "Today", status: "New" },
  { name: "Example Band", what: "Video · Live show", when: "Yesterday", status: "Contacted" },
  { name: "Sample Family", what: "Photography · Group portraits", when: "Monday", status: "Booked" },
  { name: "Example Arts Center", what: "Graphic design · Program", when: "Last week", status: "Completed" },
];

export function MariahInquiries({ large }: { large: boolean }) {
  return (
    <div className={`mf app-mock${large ? " is-large" : ""}`} aria-hidden="true">
      <div className="mf-top">
        <span className="mf-logo">Studio</span>
        {large && <span className="mf-nav"><span>Projects</span><span className="on">Inquiries</span><span>Calendar</span><span>Stats</span><span>Deliverables</span></span>}
        <Sample />
      </div>
      <div className="mf-body">
        <b className="mf-title">Inquiries</b>
        {mfInquiries.slice(0, large ? 4 : 3).map((q) => (
          <div className="mf-row" key={q.name}>
            <span><b>{q.name}</b><small>{q.what}</small></span>
            {large && <small className="mf-when">{q.when}</small>}
            <i className={`mf-status ${q.status.toLowerCase()}`}>{q.status}</i>
          </div>
        ))}
      </div>
    </div>
  );
}

export function MariahTracking() {
  return (
    <div className="mf app-mock" aria-hidden="true">
      <div className="mf-top"><span className="mf-logo">New inquiry</span><Sample /></div>
      <div className="mf-body">
        <div className="mf-row"><span><b>Form checked</b><small>Name, email, message and consent</small></span><i className="mf-status booked">Done</i></div>
        <div className="mf-row"><span><b>Duplicate check</b><small>No earlier match found</small></span><i className="mf-status booked">Done</i></div>
        <div className="mf-row"><span><b>Saved to the list</b><small>Status set to New</small></span><i className="mf-status booked">Done</i></div>
        <div className="mf-row"><span><b>Owner alerted</b><small>Email and Discord</small></span><i className="mf-status booked">Sent</i></div>
      </div>
    </div>
  );
}

export function MariahContact() {
  return (
    <div className="mf app-mock" aria-hidden="true">
      <div className="mf-top"><span className="mf-logo">Book a time</span></div>
      <div className="mf-body">
        <div className="mf-row"><span><small>Online</small><b>15-minute Google Meet</b></span><span className="mf-btn">Choose</span></div>
        <div className="mf-row"><span><small>In person</small><b>30-minute session</b></span><span className="mf-btn">Choose</span></div>
        <div className="mf-row"><span><small>In person</small><b>1-hour session</b></span><span className="mf-btn">Choose</span></div>
      </div>
    </div>
  );
}

export function MariahDelivery() {
  return (
    <div className="mf app-mock" aria-hidden="true">
      <div className="mf-top"><span className="mf-logo">Your files are ready</span><Sample /></div>
      <div className="mf-body">
        <small>Photos</small>
        <div className="mf-tiles"><i /><i /><i /><i /></div>
        <div className="mf-row"><span><b>Program design</b><small>Graphics · PDF</small></span><span className="mf-btn">Download</span></div>
      </div>
    </div>
  );
}
