import type { Metadata } from "next";
import { preload } from "react-dom";
import { localSite, Preview } from "../site";
import "./local.css";

// The export publishes this page as the home page of northcountywebsites.com,
// with /samples/repair-shop/ beside it. Links to the portfolio are absolute on purpose.
const portfolio = "https://projects.waffle-cloud.com";

const title = "Website design in Escondido and San Marcos — North County Websites";
const description =
  "Simple websites for shops and small businesses in Escondido, San Marcos and the rest of North County San Diego, from $300.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: localSite },
  openGraph: { title, description, type: "website", siteName: "North County Websites", url: localSite },
};

// Tells search engines the site's name and where the work is. No street address on purpose.
const searchDetails = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", name: "North County Websites", url: localSite, publisher: { "@id": `${localSite}#business` } },
    {
      "@type": "Organization",
      "@id": `${localSite}#business`,
      name: "North County Websites",
      url: localSite,
      logo: `${localSite}brand/ml-logo-192.png`,
      email: "mike@northcountywebsites.com",
      founder: { "@type": "Person", name: "Mike Lambert", url: `${portfolio}/` },
      areaServed: ["Escondido, CA", "San Marcos, CA", "North County San Diego, CA"],
    },
  ],
};

const address = "mike@northcountywebsites.com";
const email = `mailto:${address}?subject=${encodeURIComponent("A website for my business")}`;

// Word for word, and only with the client's OK. Each new one gets its own row.
const testimonials = [
  {
    quote: "Mike has worked for us for years and is fast, reliable, and creative. I highly recommend him.",
    from: "James H., President and COO, Gala Productions",
  },
];

const services = ["Brakes", "Oil changes", "Check engine light", "Air conditioning"];

export default function LocalBusinesses() {
  preload("/fonts/archivo-latin-var.woff2", { as: "font", type: "font/woff2", crossOrigin: "anonymous" });

  return (
    <main id="top" className="lb">
      <script
        data-search-details
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(searchDetails) }}
      />
      <div className="lb-top">
        <nav className="lb-w lb-nav" aria-label="Primary navigation">
          <a className="lb-brand" href="#top" aria-label="North County Websites, top of page">
            <img src="/brand/ml-logo-192.png" alt="" width={40} height={40} />
            <span>North County Websites</span>
          </a>
          <a href="#prices">Prices</a>
          <a href="#sites">Sites I&apos;ve built</a>
          <a href="#contact">Contact</a>
        </nav>

        <header className="lb-w lb-hero">
          <div className="lb-say">
            <h1>A simple website for your local business</h1>
            <p>
              When a friend recommends you, people look you up first. I&apos;m Mike Lambert, and I build websites for
              small businesses in Escondido, San Marcos and nearby: one clear page with what you do, when
              you&apos;re open and how to reach you.
            </p>
            {/* public/name-preview.js puts the name on the page beside this as it's typed. */}
            <form className="lb-try" data-name-preview action="#contact">
              <label>
                <span>Try it with your business name</span>
                <input type="text" name="try_name" maxLength={60} autoComplete="off" placeholder="Your business name" />
              </label>
              <fieldset>
                <legend>What kind of business?</legend>
                <div className="lb-kinds">
                  <label><input type="radio" name="try_kind" value="repair" defaultChecked />Auto repair</label>
                  <label><input type="radio" name="try_kind" value="salon" />Hair salon</label>
                  <label><input type="radio" name="try_kind" value="food" />Restaurant</label>
                  <label><input type="radio" name="try_kind" value="other" />Something else</label>
                </div>
              </fieldset>
              <div><button className="lb-btn" type="submit">Ask about a website</button></div>
            </form>
          </div>

          <div className="lb-page" data-preview-page data-kind="repair">
            <p className="lb-page-url" data-part="url">yourbusinessname.com</p>
            <div className="lb-page-top">
              <p className="big" data-part="name">Your Business Name</p>
              <p className="lb-page-line" data-part="line">Auto repair in Escondido</p>
              <p className="lb-page-call">Call (760) 555-0142</p>
            </div>
            <ul>{services.map((service) => <li key={service}>{service}</li>)}</ul>
            <div className="lb-page-foot">
              <span data-part="hours">Open today until 5:30 pm</span>
              <span>Get directions</span>
            </div>
          </div>
        </header>
      </div>

      <div className="lb-w lb-below">
        <p>
          That&apos;s a quick example with made-up details. For a full page,{" "}
          <a href="/samples/repair-shop/">open the sample repair shop</a>.
        </p>
      </div>

      <section className="lb-w lb-sec lb-cost" id="prices">
        <div>
          <h2>What it costs</h2>
          <p>You&apos;ll have the full price in writing before I start.</p>
        </div>
        <div>
          <div className="lb-deal">
            <div>
              <h3>Your first website</h3>
              <p className="lb-price">$300</p>
              <small>then $39 a month for hosting and small edits</small>
            </div>
            <ul>
              <li>One page with your services, hours and service area</li>
              <li>Your photos and a few of your reviews</li>
              <li>A large call button for people on phones</li>
              <li>A web address registered in your name</li>
            </ul>
          </div>
          <div className="lb-deal">
            <div>
              <h3>A better version of your site</h3>
              <p className="lb-price">From $500</p>
              <small>optional care for $99 a month</small>
            </div>
            <ul>
              <li>$500 for a new home page that works well on phones</li>
              <li>From $1,800 for a full site of up to five pages</li>
              <li>Care covers updates, backups, a monthly check and two small changes</li>
            </ul>
          </div>
          <div className="lb-deal">
            <div>
              <h3>Keep track of inquiries</h3>
              <p className="lb-price">$400</p>
              <small>then $30 a month</small>
            </div>
            <ul>
              <li>Every message from your contact form saved in one list</li>
              <li>An email alert when a new one arrives</li>
              <li>Repeat messages flagged</li>
              <li>A status for each, from new to completed</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="lb-w lb-sec" id="sites">
        <h2>Sites I&apos;ve built</h2>
        <div className="lb-work">
          <a href={`${portfolio}/work/gala-productions/`}>
            <Preview kind="gala-final" />
            <h3>Gala Productions, event production</h3>
            <p>A full website with venue pages and service galleries the client can update.</p>
            <p className="lb-more">See the project</p>
          </a>
          <a href={`${portfolio}/work/mariah-films/`}>
            <Preview kind="mariah-home" />
            <h3>Mariah Films, photography and video</h3>
            <p>A website that saves every inquiry in one list and alerts the owner.</p>
            <p className="lb-more">See the project</p>
          </a>
        </div>
      </section>

      <section className="lb-w lb-sec lb-cost" id="testimonials">
        <h2>What clients say</h2>
        <div>
          {testimonials.map(({ quote, from }) => (
            <figure className="lb-quote" key={from}>
              <blockquote>
                <p>&ldquo;{quote}&rdquo;</p>
              </blockquote>
              <figcaption>{from}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="lb-w lb-sec lb-how">
        <div>
          <h2>How it works</h2>
          <ol>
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
        </div>
        <div>
          <h2>Common questions</h2>
          <dl>
            <dt>Who owns the web address?</dt>
            <dd>You do. I register it in your name.</dd>
            <dt>What do you need from me?</dt>
            <dd>
              Your services, hours and a few photos. No good photos? I have experience as a photographer, and I can
              come by and take some. I&apos;ll write the page and check the details with you.
            </dd>
            <dt>How do I change something later?</dt>
            <dd>Email me. Small edits are part of the monthly price for a first website.</dd>
            <dt>Where do you work?</dt>
            <dd>Escondido, San Marcos and the rest of North County San Diego.</dd>
          </dl>
        </div>
      </section>

      <section className="lb-contact" id="contact">
        <div className="lb-w">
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
            <button className="lb-btn" type="submit">Send message</button>
            <p className="form-status" data-form-status role="status" tabIndex={-1} />
            <p className="form-note">
              I&apos;ll only use this to reply and to do the work you ask for. <a href="/privacy/">Privacy</a>
            </p>
          </form>
        </div>
        <script data-contact-form-script defer src="/contact-form.js" />
        <script data-name-preview-script defer src="/name-preview.js" />
        <script data-stats-script defer src="/stats.js" />
      </section>

      <footer className="lb-foot">
        <div className="lb-w">
          <a href={`${portfolio}/`}>See my full portfolio</a>
          <a href="/privacy/">Privacy</a>
        </div>
      </footer>
    </main>
  );
}
