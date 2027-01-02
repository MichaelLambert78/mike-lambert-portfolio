// Visit counts for northcountywebsites.com, sent to Mike's own Umami through /stats/.
// Records what people look at and click, never what they type. No cookies.
(() => {
  // Automated browsers, such as the ones used to test this site, aren't visitors.
  // Neither is the copy of the page that the stats dashboard shows under its heatmap.
  if (navigator.webdriver || window.top !== window.self) return;
  if (location.hostname !== "northcountywebsites.com") return;

  const website = "5d2f4f0e-6c1b-4d0e-9a57-2b8c7e41a9d3";
  const tracker = document.createElement("script");
  tracker.src = "/stats/count.js";
  tracker.dataset.websiteId = website;
  tracker.dataset.hostUrl = "/stats";
  tracker.dataset.performance = "true";
  // Nothing below starts for a browser that isn't counted: it gets an empty count.js.
  tracker.onload = () => { if (window.umami) start(); };
  document.head.append(tracker);

  function start() {
    const track = (name, data) => window.umami.track(name, data);

    // Parts of the page that stayed on screen for a moment.
    const names = { prices: "Prices", sites: "Sites I've built", testimonials: "What clients say", contact: "Contact" };
    const timers = new Map();
    const sections = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        clearTimeout(timers.get(target));
        if (!isIntersecting) continue;
        timers.set(target, setTimeout(() => {
          sections.unobserve(target);
          track("Looked at a section", { section: names[target.id] });
        }, 1500));
      }
    }, { rootMargin: "-40% 0px -40% 0px" });
    for (const id of Object.keys(names)) {
      const section = document.getElementById(id);
      if (section) sections.observe(section);
    }

    document.addEventListener("click", (event) => {
      const link = event.target.closest?.("a[href]");
      if (!link) return;
      const href = link.getAttribute("href");
      if (href.startsWith("mailto:")) track("Clicked the email address");
      else if (href.startsWith("tel:")) track("Clicked a phone number");
      else if (link.hostname !== location.hostname) track("Opened another site", { address: link.hostname + link.pathname });
    }, true);

    const once = (selector, type, send) => {
      document.querySelector(selector)?.addEventListener(type, send, { once: true });
    };
    once("[data-contact-form]", "input", () => track("Started the contact form"));
    once("[data-name-preview]", "input", () => track("Tried the example page"));
    // public/contact-form.js says how sending went.
    document.addEventListener("contact-form", (event) => {
      track(event.detail === "sent" ? "Sent the contact form" : "Contact form failed");
    });

    // Where people click and how far down they get, for the heatmap.
    const root = document.documentElement;
    const size = () => ({
      pageW: root.scrollWidth, pageH: root.scrollHeight, viewportW: innerWidth, viewportH: innerHeight,
    });
    let spots = [];
    let deepest = 0;
    let savedDepth = 0;
    const depth = () => {
      deepest = Math.max(deepest, Math.min(100, Math.round(((scrollY + innerHeight) / root.scrollHeight) * 100)));
    };
    const save = () => {
      if (deepest > savedDepth) {
        spots.push({ type: "scroll", url: location.href, scrollPct: deepest, ...size() });
        savedDepth = deepest;
      }
      const cache = window.umami.getSession().cache;
      if (!spots.length || !cache) return;
      fetch("/stats/api/record", {
        method: "POST",
        keepalive: true,
        credentials: "same-origin",
        headers: { "Content-Type": "application/json", "x-umami-cache": cache },
        body: JSON.stringify({ type: "heatmap", payload: { website, events: spots } }),
      }).catch(() => {});
      spots = [];
    };
    depth();
    addEventListener("scroll", depth, { passive: true });
    document.addEventListener("click", (event) => {
      if (!event.isTrusted || event.button !== 0) return;
      spots.push({
        type: "click", url: location.href, x: Math.round(event.clientX), y: Math.round(event.clientY),
        pageX: Math.round(event.pageX), pageY: Math.round(event.pageY), ...size(),
      });
      if (spots.length >= 10) save();
    }, true);

    // How long the page was actually on screen. Sent the first time it's left or hidden.
    let seconds = 0;
    let since = document.visibilityState === "visible" ? performance.now() : 0;
    let sent = false;
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") { since = performance.now(); return; }
      if (since) seconds += (performance.now() - since) / 1000;
      since = 0;
      save();
      if (sent) return;
      sent = true;
      track("Left the page", { seconds: Math.round(seconds), scrolled: deepest });
    });
  }
})();
