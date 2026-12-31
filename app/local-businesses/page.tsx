import type { Metadata } from "next";
import { ArrowIcon, localSite, Preview } from "../site";

// The export publishes this page as the home page of northcountywebsites.com,
// with /samples/repair-shop/ beside it. Links to the portfolio are absolute on purpose.
const portfolio = "https://projects.waffle-cloud.com";

const title = "Websites for local businesses — North County Websites";
const description =
  "Simple websites for shops and small businesses in Escondido, San Marcos and nearby, from $300.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: localSite },
  openGraph: { title, description, type: "website", siteName: "North County Websites", url: localSite },
};

const address = "mike@northcountywebsites.com";
const email = `mailto:${address}?subject=${encodeURIComponent("A website for my business")}`;

export default function LocalBusinesses() {
  return (
    <main id="top">
      <nav className="site-nav" aria-label="Primary navigation">
        <a className="brand" href="#top" aria-label="North County Websites, top of page">
          <img src="/brand/ml-logo-192.png" alt="" width={36} height={36} />
          <span>North County Websites</span>
        </a>
        <div className="nav-links">
          <a href="#prices">Prices</a>
          <a href="#sites">Sites I&apos;ve built</a>
          <a className="pill dark" href="#contact">Contact</a>
        </div>
      </nav>

      <header className="wrap local-hero">
        <div>
          <p className="kicker">Escondido, San Marcos and nearby</p>
          <h1>A simple website for your local business</h1>
          <p className="lede">
            When a friend recommends you, people look you up first. I&apos;m Mike Lambert, and I&apos;ll give them
            one clear page with what you do, when you&apos;re open and how to reach you.
          </p>
          <div className="hero-actions">
            <a className="pill dark" href="#contact">Ask about a website</a>
            <a className="pill outline" href="/samples/repair-shop/">Open the sample</a>
          </div>
        </div>
        <figure className="sample-shot">
          <a href="/samples/repair-shop/">
            <img
              src="/samples/repair-shop/preview.webp"
              width={1200}
              height={900}
              alt="Sample website for a made-up repair shop, with a large call button"
            />
          </a>
          <figcaption>A sample page for a made-up repair shop. <a href="/samples/repair-shop/">Try it yourself</a></figcaption>
        </figure>
      </header>

      <section className="wrap section" id="prices">
        <div className="section-head">
          <h2>What it costs</h2>
          <p>You&apos;ll have the full price in writing before I start.</p>
        </div>
        <div className="offers">
          <div className="offer">
            <h3>Your first website</h3>
            <p className="price">$300 <small>then $39 a month for hosting and small edits</small></p>
            <ul>
              <li>One page with your services, hours and service area</li>
              <li>Your photos and a few of your reviews</li>
              <li>A large call button for people on phones</li>
              <li>A web address registered in your name</li>
            </ul>
          </div>
          <div className="offer">
            <h3>A better version of your site</h3>
            <p className="price">From $500 <small>optional care for $99 a month</small></p>
            <ul>
              <li>$500 for a new home page that works well on phones</li>
              <li>From $1,800 for a full site of up to five pages</li>
              <li>Care covers updates, backups, a monthly check and two small changes</li>
            </ul>
          </div>
          <div className="offer">
            <h3>Keep track of inquiries</h3>
            <p className="price">$400 <small>then $30 a month</small></p>
            <ul>
              <li>Every message from your contact form saved in one list</li>
              <li>An email alert when a new one arrives</li>
              <li>Repeat messages flagged</li>
              <li>A status for each, from new to completed</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head"><h2>How it works</h2></div>
        <ol className="steps">
          <li>
            <h3>Send me a message</h3>
            <p>Tell me your business name and what you do. A few lines is plenty.</p>
          </li>
          <li>
            <h3>See a page with your name on it</h3>
            <p>I&apos;ll make a first version from your public listing, so you can judge the real thing.</p>
          </li>
          <li>
            <h3>Go live when you&apos;re happy</h3>
            <p>If you want it, you pay half up front. I finish the page, set up the hosting and put it online.</p>
          </li>
        </ol>
      </section>

      <section className="wrap section" id="sites">
        <div className="section-head">
          <h2>Sites I&apos;ve built</h2>
        </div>
        <div className="work-grid">
          <a className="work-card" href={`${portfolio}/work/gala-productions/`}>
            <div className="work-visual"><Preview kind="gala-final" /></div>
            <div className="work-meta"><h3>Gala Productions</h3><span>Event production company</span></div>
            <p>A full website with venue pages and service galleries the client can update.</p>
            <span className="read-more">See the project <ArrowIcon /></span>
          </a>
          <a className="work-card" href={`${portfolio}/work/mariah-films/`}>
            <div className="work-visual"><Preview kind="mariah-home" /></div>
            <div className="work-meta"><h3>Mariah Films</h3><span>Photography and video business</span></div>
            <p>A website that saves every inquiry in one list and alerts the owner.</p>
            <span className="read-more">See the project <ArrowIcon /></span>
          </a>
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head"><h2>Common questions</h2></div>
        <div className="answers">
          <div>
            <h3>Who owns the web address?</h3>
            <p>You do. I register it in your name.</p>
          </div>
          <div>
            <h3>What do you need from me?</h3>
            <p>Your services, hours and a few photos. I&apos;ll write the page and check the details with you.</p>
          </div>
          <div>
            <h3>How do I change something later?</h3>
            <p>Email me. Small edits are part of the monthly price for a first website.</p>
          </div>
        </div>
      </section>

      <section className="wrap section contact" id="contact">
        <div>
          <h2>Want to see one with your name on it?</h2>
          <p>Tell me about your business and I&apos;ll take it from there.</p>
          <p>
            Prefer email? Write to <a href={email}>{address}</a>.
          </p>
        </div>
        <form className="contact-form" method="post" action="/contact/send" data-contact-form data-email={address}>
          <label>
            Your name
            <input name="name" autoComplete="name" maxLength={100} required />
          </label>
          <label>
            Business name
            <input name="business" autoComplete="organization" maxLength={150} required />
          </label>
          <label>
            Email
            <input name="email" type="email" autoComplete="email" maxLength={200} required />
          </label>
          <label>
            Message
            <textarea name="message" rows={5} maxLength={4000} required />
          </label>
          {/* People never see this box. Programs that fill in every box give themselves away. */}
          <div className="form-trap" aria-hidden="true">
            <label>
              Leave this empty
              <input name="fax_extension" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          <button className="pill dark" type="submit">Send message</button>
          <p className="form-status" data-form-status role="status" tabIndex={-1} />
          <p className="form-note">
            I&apos;ll only use this to reply and to do the work you ask for. <a href="/privacy/">Privacy</a>
          </p>
        </form>
        <script data-contact-form-script defer src="/contact-form.js" />
      </section>

      <footer className="site-footer local-footer">
        <div className="wrap">
          <a href={`${portfolio}/`}>See my full portfolio</a>
          <a href="/privacy/">Privacy</a>
        </div>
      </footer>
    </main>
  );
}
