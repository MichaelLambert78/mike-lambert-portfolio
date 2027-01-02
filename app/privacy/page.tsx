import type { Metadata } from "next";
import { localSite } from "../site";
import "../local-businesses/local.css";

// The export publishes this page as northcountywebsites.com/privacy/. It covers
// that site only, so links home are absolute on purpose.
const title = "Privacy — North County Websites";
const description = "What information I receive when you visit, email or pay me, and what I do with it.";
const url = `${localSite}privacy/`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, type: "website", siteName: "North County Websites", url },
};

const address = "mike@northcountywebsites.com";
const email = `mailto:${address}?subject=${encodeURIComponent("A privacy question")}`;

export default function Privacy() {
  return (
    <main id="top" className="lb">
      <div className="lb-top">
        <nav className="lb-w lb-nav" aria-label="Primary navigation">
          <a className="lb-brand" href={localSite} aria-label="North County Websites, home page">
            <img src="/brand/ml-logo-192.png" alt="" width={40} height={40} />
            <span>North County Websites</span>
          </a>
          <a href={`${localSite}#prices`}>Prices</a>
          <a href={`${localSite}#sites`}>Sites I&apos;ve built</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>

      <article className="lb-w lb-policy">
        <h1>Privacy</h1>
        <p>
          I&apos;m Mike Lambert, and I run North County Websites. This page explains what information I receive when
          you visit this site, email me or pay me, and what I do with it.
        </p>
        <p>Effective January 2, 2027</p>

        <h2>When you visit</h2>
        <p>
          This site has no accounts or ads. I count visits with a tool I run myself. It records the pages and sections
          you look at, where you click, how far you scroll, how long you stay and how fast the page loads. It also
          records the site or link you came from, your browser, device type, screen size, language and approximate
          location, such as your city. It notes that a form was started or sent, but not what you type.
        </p>
        <p>
          It doesn&apos;t save your IP address or use cookies. It can tell that two visits in the same month probably
          came from the same browser, but not who you are. If you&apos;d rather not be counted,{" "}
          <a href="/stats/off">turn counting off in this browser</a>. That choice is kept in a cookie.
        </p>
        <p>
          Cloudflare delivers and protects the site, so it handles technical details such as your IP address. It also
          measures visits and page speed for me without cookies. It may set a security cookie if it needs to check that
          a visitor is a real person.
        </p>
        <p>
          Neither count follows you to other websites, so the site works the same if your browser sends a Do Not Track
          signal.
        </p>

        <h2>When you write to me</h2>
        <p>
          If you use the contact form, I receive your name, business name, email address and message. They&apos;re
          saved in my contact list, and I get a copy as an alert through Discord, a messaging service. If you email me,
          I receive your address and whatever you write. My email is hosted by Google.
        </p>
        <p>
          I use your message to reply and to do the work you ask for, and I may keep notes about our conversation.
        </p>

        <h2>If I email you first</h2>
        <p>
          I sometimes write to local businesses. I keep a record of the business name, the contact details it has made
          public, and when I wrote. Tell me you&apos;d rather not hear from me and I&apos;ll stop. I&apos;ll keep just
          enough to make sure I don&apos;t write again.
        </p>

        <h2>When you pay me</h2>
        <p>
          Card payments go through Stripe&apos;s own pages. I never see or store your full card number. Stripe tells me
          who paid, how much and when, along with the contact details you enter.{" "}
          <a href="https://stripe.com/privacy">Stripe&apos;s privacy policy</a> covers what it does with your
          information.
        </p>
        <p>I keep invoices and payment records for my bookkeeping and taxes.</p>

        <h2>Where it&apos;s kept and who sees it</h2>
        <p>
          Invoices, contact notes and bookkeeping records are on systems I run myself. Google, Stripe,
          Cloudflare and Discord handle information as described above. I also get reminders through Discord, and those
          can include a business name.
        </p>
        <p>
          I don&apos;t sell your information or share it for advertising. I would share it if the law required me to,
          or with someone who helps me with my taxes.
        </p>

        <h2>Seeing, correcting or deleting it</h2>
        <p>
          Email <a href={email}>{address}</a> and I&apos;ll tell you what I have about you, correct it or delete it. I
          may need to keep some records, such as invoices, for taxes. I keep other information only as long as I need it
          for the reasons on this page.
        </p>

        <h2>Changes</h2>
        <p>If I change how I handle information, I&apos;ll update this page and the date at the top.</p>
      </article>

      <section className="lb-contact" id="contact">
        <div className="lb-w">
          <h2>Have a question about this?</h2>
          <p>
            Write to <a href={email}>{address}</a> and I&apos;ll answer it myself.
          </p>
        </div>
        <script data-stats-script defer src="/stats.js" />
      </section>

      <footer className="lb-foot">
        <div className="lb-w">
          <a href={localSite}>Back to the home page</a>
          <a href="/privacy/">Privacy</a>
        </div>
      </footer>
    </main>
  );
}
