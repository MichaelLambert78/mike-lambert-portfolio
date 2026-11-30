import Link from "next/link";
import type { PreviewKind } from "./projects";

export const contact = {
  email: "mailto:mjl4878@gmail.com",
  linkedin: "https://www.linkedin.com/in/mike-lambert2/",
  github: "https://github.com/MichaelLambert78",
};

export function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="arrow-icon">
      <path d="M5 15 15 5M7 5h8v8" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

export function SiteNav({ home = false }: { home?: boolean }) {
  const prefix = home ? "" : "/";
  return (
    <nav className="site-nav" aria-label="Primary navigation">
      <Link className="brand" href="/" aria-label="Mike Lambert home">
        <img src="/brand/ml-logo-192.png" alt="" width={36} height={36} />
        <span>Mike Lambert</span>
      </Link>
      <div className="nav-links">
        <a href={`${prefix}#work`}>Work</a>
        <a href={`${prefix}#capabilities`}>Capabilities</a>
        <a className="pill dark" href={`${prefix}#contact`}>Contact</a>
      </div>
    </nav>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer" id="contact">
      <div className="wrap footer-inner">
        <div>
          <h2>Let&apos;s build something useful.</h2>
          <p>Designed, built, deployed and run by Mike Lambert. Open to conversations about systems, automation and product work.</p>
        </div>
        <div className="footer-actions">
          <a className="pill light" href={contact.email}>Email me</a>
          <a className="pill outline" href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowIcon /></a>
          <a className="pill outline" href={contact.github} target="_blank" rel="noreferrer">GitHub <ArrowIcon /></a>
        </div>
      </div>
    </footer>
  );
}

function SampleTag() {
  return <span className="sample-tag">Sample data</span>;
}

function Bars({ heights, highlight }: { heights: number[]; highlight: number }) {
  return (
    <div className="bars">
      {heights.map((h, i) => (
        <span key={i} className={i === highlight ? "hot" : undefined} style={{ height: `${h}%` }} />
      ))}
    </div>
  );
}

const hlStats = [
  { label: "Known income", value: "$4,850.00", note: "All income known" },
  { label: "Bills", value: "$2,410.00", note: "No estimates" },
  { label: "Available cash", value: "$615.00", note: "Still available to apply", good: true },
  { label: "Fixed allocations", value: "$525.00", note: "Once per cycle" },
  { label: "Applied to goal", value: "$1,300.00", note: "Recorded payments" },
];

function HlTopbar() {
  return (
    <div className="hl-top">
      <span className="hl-brand"><i>HL</i>HomeLedger</span>
      <span className="hl-nav"><span>Dashboard</span><span className="on">Cycles</span><span>Accounts</span><span>Recurring</span><span>History</span></span>
      <span className="hl-ok">Healthy</span>
    </div>
  );
}

function HlStats({ count }: { count: number }) {
  return (
    <div className="hl-stats">
      {hlStats.slice(0, count).map((stat) => (
        <div key={stat.label}>
          <small>{stat.label}</small>
          <strong className={stat.good ? "good" : undefined}>{stat.value}</strong>
          <span>{stat.note}</span>
        </div>
      ))}
    </div>
  );
}

function HlPanel({ kicker, title, rows, total }: { kicker: string; title: string; rows: [string, string, string, string?][]; total?: [string, string] }) {
  return (
    <div className="hl-panel">
      <div className="hl-panel-head"><small>{kicker}</small><b>{title}</b></div>
      {rows.map(([name, meta, amount, tag]) => (
        <div className="hl-row" key={name}>
          <span><b>{name}</b><small>{meta}</small></span>
          <span className="hl-amt">{amount}</span>
          {tag && <span className={`hl-tag${tag === "Paid" ? " paid" : ""}`}>{tag}</span>}
        </div>
      ))}
      {total && <div className="hl-row hl-total"><b>{total[0]}</b><span className="hl-amt">{total[1]}</span></div>}
    </div>
  );
}

function HlIncome() {
  return (
    <HlPanel
      kicker="Funding"
      title="Income"
      rows={[
        ["Earner A · Salary", "20th · expected", "$2,400.00", "Edit"],
        ["Earner B · Paycheck", "22nd · actual", "$2,450.00", "Edit"],
      ]}
      total={["Known income", "$4,850.00"]}
    />
  );
}

function HlBills() {
  return (
    <HlPanel
      kicker="Obligations"
      title="Bills"
      rows={[
        ["Housing", "actual · paid on the 22nd", "$1,650.00", "Paid"],
        ["Utilities", "actual · paid on the 22nd", "$310.00", "Paid"],
        ["Car insurance", "estimate · pending", "$450.00", "Edit"],
      ]}
      total={["Known bills", "$2,410.00"]}
    />
  );
}

function HlAllocations() {
  return (
    <div className="hl-panel">
      <div className="hl-panel-head"><small>Every cycle</small><b>Allocations</b></div>
      <div className="hl-row"><span><b>Emergency fund</b><small>Paid $150.00 · Remaining $0.00</small></span><span className="hl-amt">$150.00</span><span className="hl-tag">Payments</span></div>
      <div className="hl-row"><span><b>Household spending</b><small>Paid $100.00 · Remaining $25.00</small></span><span className="hl-amt">$125.00</span><span className="hl-tag">Payments</span></div>
      <div className="hl-row"><span><b>Savings payback</b><small>Paid $250.00 · Remaining $0.00</small><em>$2,000.00 payback remaining · 8 payments left</em></span><span className="hl-amt">$250.00</span><span className="hl-tag">Payments</span></div>
    </div>
  );
}

function HlRemainder() {
  return (
    <div className="hl-panel">
      <div className="hl-panel-head"><small>Goal</small><b>Remainder</b></div>
      <div className="hl-kv"><span>Target</span><b className="accent">$1,915.00</b></div>
      <div className="hl-kv"><span>Paid</span><b className="good">$1,300.00</b></div>
      <div className="hl-kv"><span>Remaining</span><b className="warn">$615.00</b></div>
    </div>
  );
}

export function Preview({ kind, large = false }: { kind: PreviewKind; large?: boolean }) {
  const cls = `screen${large ? " screen-large" : ""}`;

  switch (kind) {
    case "known-state-dashboard":
      return (
        <div className={cls} aria-hidden="true">
          <div className="screen-head"><b>Known State</b><SampleTag /></div>
          <div className="stat-grid">
            <div><small>YTD spend</small><strong>$12,840</strong></div>
            <div><small>Cash result</small><strong>+$4,216</strong></div>
            <div><small>Needs review</small><strong>7</strong></div>
          </div>
          <Bars heights={[45, 62, 52, 78, 70, 92]} highlight={5} />
        </div>
      );
    case "known-state-queue":
      return (
        <div className={cls} aria-hidden="true">
          <div className="screen-head"><b>Review queue · 14 pending</b><SampleTag /></div>
          <div className="row"><span>Hardware store · $84.20</span><em>Matched</em></div>
          <div className="row"><span>Duplicate of #1042</span><em>Held</em></div>
          <div className="row"><span>Software · $29.00</span><span>Tools</span></div>
          <div className="row"><span>Office supplies · $46.75</span><span>Supplies</span></div>
        </div>
      );
    case "known-state-flow":
      return (
        <div className={cls} aria-hidden="true">
          <div className="screen-head"><b>Ingestion</b><SampleTag /></div>
          <div className="flow">
            <span>Email</span><i>→</i><span>Parse</span><i>→</i><span>Dedupe</span><i>→</i><span className="accent">Queue</span>
          </div>
        </div>
      );
    case "job-watch-queue":
      return (
        <div className={cls} aria-hidden="true">
          <div className="screen-head"><b>Job Watch</b><SampleTag /></div>
          <div className="row score"><b>92</b><span>Systems Engineer · Remote</span><em>Review</em></div>
          <div className="row score"><b>87</b><span>Automation Lead · Hybrid</span><span>Saved</span></div>
          <div className="row score"><b>74</b><span>Platform Support · Remote</span><span>New</span></div>
        </div>
      );
    case "job-watch-flow":
      return (
        <div className={cls} aria-hidden="true">
          <div className="screen-head"><b>Pipeline</b><SampleTag /></div>
          <div className="flow">
            <span>New</span><i>→</i><span>Review</span><i>→</i><span>Applied</span><i>→</i><span className="accent">Outcome</span>
          </div>
          <div className="row"><span>Rejection reason</span><span>Logged</span></div>
        </div>
      );
    case "home-ledger-desktop":
      return (
        <div className={`hl hl-window${large ? " hl-large" : ""}`} aria-hidden="true">
          <HlTopbar />
          <div className="hl-body">
            <div className="hl-title">
              <div><small>22nd bill-pay cycle</small><b>Sample cycle</b></div>
              <SampleTag />
            </div>
            <HlStats count={large ? 5 : 3} />
            {large ? (
              <div className="hl-columns">
                <div className="hl-stack">
                  <HlIncome />
                  <HlBills />
                </div>
                <div className="hl-stack">
                  <HlAllocations />
                  <HlRemainder />
                </div>
              </div>
            ) : (
              <HlBills />
            )}
          </div>
        </div>
      );
    case "home-ledger-cycle":
      return (
        <div className="hl hl-window" aria-hidden="true">
          <HlTopbar />
          <div className="hl-body">
            <HlStats count={3} />
            <HlIncome />
          </div>
        </div>
      );
    case "home-ledger-allocations":
      return (
        <div className="hl hl-window" aria-hidden="true">
          <HlTopbar />
          <div className="hl-body">
            <HlAllocations />
          </div>
        </div>
      );
    case "questbound-fight":
      return (
        <div className={`${cls} qb`} aria-hidden="true">
          <div className="screen-head"><b>Fight · Lantern Keeper</b><SampleTag /></div>
          <div className="qb-foe">
            <div><b>Lantern Keeper</b><small>Elite · hits you on 11+</small></div>
            <div className="meter"><i style={{ width: "58%" }} /></div>
          </div>
          <div className="qb-actions">
            <span><b>Quick Strike</b><small>DEX · 12+ · 45%</small></span>
            <span><b>Guard</b><small>CON · 10+ · 55%</small></span>
            <span><b>Drink potion</b><small>+25 HP</small></span>
            <span className="muted"><b>Flee</b><small>Not here</small></span>
          </div>
          <div className="qb-log">You d20 14 + 3 = 17 vs 15 · <em>HIT</em> · 6 damage</div>
        </div>
      );
    case "questbound-hero":
      return (
        <div className={`${cls} qb`} aria-hidden="true">
          <div className="screen-head"><b>Hero · Wizard · Level 4</b><SampleTag /></div>
          <div className="stat-grid">
            <div><small>HP</small><strong>28 / 34</strong></div>
            <div><small>XP</small><strong>520 / 700</strong></div>
            <div><small>Gold</small><strong>146</strong></div>
          </div>
          <div className="row"><span>Weapon</span><span>Ashwood Staff</span></div>
          <div className="row"><span>Chest</span><span>Traveller&apos;s Robe</span></div>
          <div className="row"><span>Status</span><em>Alive</em></div>
        </div>
      );
    case "questbound-review":
      return (
        <div className={cls} aria-hidden="true">
          <div className="screen-head"><b>Second opinion · findings</b><SampleTag /></div>
          <div className="row"><span><em>P0</em> First choice is too many screens away</span></div>
          <div className="row"><span><em>P0</em> Combat odds are hidden</span></div>
          <div className="row"><span><em>P1</em> Early elite fight is too swingy</span></div>
          <div className="row"><span><em>P2</em> Choices that change nothing</span></div>
        </div>
      );
    case "questbound-map":
      return (
        <div className={cls} aria-hidden="true">
          <div className="screen-head"><b>Story map</b><SampleTag /></div>
          <div className="flow">
            <span>Road at dusk</span><i>→</i><span>Lantern</span><i>→</i><span>Gate</span><i>→</i><span className="accent">Village</span>
          </div>
          <div className="row"><span>Unreachable nodes</span><em>Flagged</em></div>
          <div className="row"><span>Flags never read</span><em>Flagged</em></div>
        </div>
      );
    case "gala-compare":
      return (
        <div className={`${cls} gala`} aria-label="Gala Productions wireframe and final website comparison">
          <div className="screen-head"><b>Requested → Delivered</b></div>
          <div className="compare">
            <figure data-fallback="Wireframe">
              <img src="/gala/gala-wireframe-homepage.jpg" loading="lazy" alt="Requested Gala Productions homepage wireframe" />
            </figure>
            <figure data-fallback="Final site">
              <img src="/gala/gala-final-homepage.jpg" loading="lazy" alt="Final Gala Productions homepage" />
            </figure>
          </div>
        </div>
      );
    case "gala-structure":
      return (
        <div className={cls} aria-hidden="true">
          <div className="screen-head"><b>Content structure</b></div>
          <div className="flow">
            <span>Home</span><i>→</i><span>Services</span><i>→</i><span>Venues</span><i>→</i><span className="accent">Enquire</span>
          </div>
          <div className="row"><span>Venue pages</span><span>Client-editable</span></div>
          <div className="row"><span>Service galleries</span><span>Client-editable</span></div>
        </div>
      );
  }
}
