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
    case "home-ledger-phone":
      return (
        <div className="phone" aria-hidden="true">
          <div className="phone-screen">
            <b>HomeLedger</b>
            <small>Available until the 22nd</small>
            <strong>$2,184</strong>
            <div className="meter"><i style={{ width: "62%" }} /></div>
            <div className="row"><span>Rent</span><span>Paid</span></div>
            <div className="row"><span>Utilities</span><span>Due 15th</span></div>
            <SampleTag />
          </div>
        </div>
      );
    case "home-ledger-cycle":
      return (
        <div className={cls} aria-hidden="true">
          <div className="screen-head"><b>Current cycle · 7th to 22nd</b><SampleTag /></div>
          <div className="stat-grid">
            <div><small>Available</small><strong>$2,184</strong></div>
            <div><small>Bills due</small><strong>$1,320</strong></div>
            <div><small>Allocated</small><strong>$640</strong></div>
          </div>
          <div className="meters">
            <div><span>Income</span><div className="meter"><i style={{ width: "88%" }} /></div></div>
            <div><span>Bills</span><div className="meter"><i style={{ width: "64%" }} /></div></div>
            <div><span>Allocated</span><div className="meter"><i style={{ width: "42%" }} /></div></div>
          </div>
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
