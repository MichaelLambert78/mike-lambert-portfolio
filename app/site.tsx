import Link from "next/link";
import {
  JobWatchDashboard,
  JobWatchExplorer,
  KnownStateDashboard,
  KnownStateFlow,
  KnownStateQueue,
  MariahDelivery,
  MariahInquiries,
  QuestboundFight,
  QuestboundHero,
  QuestboundMap,
  QuestboundPlay,
  QuestboundReview,
  QuestboundWorld,
} from "./mocks";
import type { PreviewKind } from "./projects";

// The local business page has its own domain. It is served from the same
// container (see deploy/northcountywebsites.nginx.conf).
export const localSite = "https://northcountywebsites.com/";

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
        <a href={localSite}>Local businesses</a>
        <a href={`${prefix}#work`}>Work</a>
        <a className="nav-optional" href={`${prefix}#capabilities`}>Capabilities</a>
        <a className="pill dark" href={`${prefix}#contact`}>Contact</a>
      </div>
    </nav>
  );
}

type FooterProps = { title?: string; text?: string; action?: string; email?: string; link?: { href: string; label: string }; privacy?: boolean };

export function SiteFooter({
  title = "Let's build something useful.",
  text = "Designed, built, deployed and run by Mike Lambert. Open to conversations about systems, automation and product work.",
  action,
  email = contact.email,
  link,
  privacy = false,
}: FooterProps) {
  return (
    <footer className="site-footer" id="contact">
      <div className="wrap footer-inner">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="footer-actions">
          <a className="pill light" href={email}>{action ?? "Email me"}</a>
          {link && <a className="pill outline" href={link.href}>{link.label} <ArrowIcon /></a>}
          {!action && (
            <>
              <a className="pill outline" href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowIcon /></a>
              <a className="pill outline" href={contact.github} target="_blank" rel="noreferrer">GitHub <ArrowIcon /></a>
            </>
          )}
        </div>
        {privacy && <p className="footer-legal"><a href="/privacy/">Privacy</a></p>}
      </div>
    </footer>
  );
}

function SampleTag() {
  return <span className="sample-tag">Sample data</span>;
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

function SiteShot({ name, alt, eager = false }: { name: string; alt: string; eager?: boolean }) {
  return (
    <div className="site-shot">
      <img src={`/mariah/${name}.webp`} alt={alt} width={1600} height={1000} loading={eager ? undefined : "lazy"} />
    </div>
  );
}

export function Preview({ kind, large = false }: { kind: PreviewKind; large?: boolean }) {
  const cls = `screen${large ? " screen-large" : ""}`;

  switch (kind) {
    case "known-state-dashboard":
      return <KnownStateDashboard large={large} />;
    case "known-state-queue":
      return <KnownStateQueue />;
    case "known-state-flow":
      return <KnownStateFlow />;
    case "job-watch-dashboard":
      return <JobWatchDashboard large={large} />;
    case "job-watch-queue":
      return <JobWatchDashboard large={false} />;
    case "job-watch-flow":
      return <JobWatchExplorer />;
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
    case "questbound-play":
      return <QuestboundPlay large={large} />;
    case "questbound-fight":
      return <QuestboundFight />;
    case "questbound-hero":
      return <QuestboundHero />;
    case "questbound-review":
      return <QuestboundReview />;
    case "questbound-map":
      return <QuestboundMap />;
    case "questbound-world":
      return <QuestboundWorld />;
    case "mariah-inquiries":
      return <MariahInquiries large={large} />;
    case "mariah-home":
      return large ? (
        <div className="mf-hero">
          <SiteShot name="home" alt="Mariah Films homepage on a computer" eager />
          <img className="mf-phone" src="/mariah/phone-home.webp" width={520} height={1125} alt="Mariah Films homepage on a phone" />
        </div>
      ) : (
        <div className="shot" data-fallback="Mariah Films">
          <img src="/mariah/home-tall.webp" alt="Mariah Films homepage" width={960} height={1200} />
        </div>
      );
    case "mariah-work":
      return <SiteShot name="work" alt="Mariah Films project archive filtered to theatre" />;
    case "mariah-project":
      return <SiteShot name="project" alt="Photo gallery on a Mariah Films project page" />;
    case "mariah-pricing":
      return <SiteShot name="pricing" alt="Rate tables on the Mariah Films pricing page" />;
    case "mariah-booking":
      return <SiteShot name="booking" alt="Mariah Films booking window with three choices" />;
    case "mariah-delivery":
      return <MariahDelivery />;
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
    case "gala-final":
      return (
        <div className="shot" data-fallback="Gala Productions">
          <img src="/gala/gala-final-homepage.jpg" alt="Gala Productions homepage" />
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
