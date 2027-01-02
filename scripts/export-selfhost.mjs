import { spawn } from "node:child_process";
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import process from "node:process";

const port = 4178;
const origin = `http://127.0.0.1:${port}`;
const output = new URL("../selfhost-dist/", import.meta.url);
// The local business page and its sample are a site of their own at localSite.
// They ship inside the portfolio build so one deploy updates both.
const localSite = "https://northcountywebsites.com/";
const localOutput = new URL("northcounty/", output);

// The old portfolio addresses forward to the new domain.
function redirectPage(target) {
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>This page has moved</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="refresh" content="0; url=${target}"><link rel="canonical" href="${target}">
</head><body><p>This page has moved to <a href="${target}">${target}</a></p></body></html>
`;
}

// The local site has its own typeface, so the portfolio's fonts aren't fetched early there.
// It also has its own visit counter, public/stats.js, instead of the portfolio's.
const withoutPortfolioCounter = (html) => html.replace(/<script[^>]*data-goatcounter[^>]*><\/script>/g, "");
const withoutPortfolioFonts = (html) =>
  html.replace(/<link rel="preload" href="\/fonts\/(?:inter|space-grotesk)[^>]*>/g, "");

const server = spawn(
  process.execPath,
  ["node_modules/vinext/dist/cli.js", "start", "--port", String(port), "--hostname", "127.0.0.1"],
  { stdio: ["ignore", "pipe", "pipe"] },
);

let serverOutput = "";
server.stdout.on("data", (chunk) => { serverOutput += chunk; });
server.stderr.on("data", (chunk) => { serverOutput += chunk; });

// Case-study pages exported alongside the homepage. Keep in sync with app/projects.ts.
const caseStudySlugs = ["mariah-films", "gala-productions", "known-state", "job-watch", "homeledger", "questbound"];

function toStatic(html) {
  // This portfolio has no client-side state. Removing the Vinext runtime turns
  // the server-rendered response into a portable static document for nginx.
  // Keep the explicitly marked GoatCounter script for privacy-friendly traffic
  // analytics while stripping the framework runtime.
  return html
    .replace(/<script(?![^>]*data-(?:goatcounter|contact-form-script|name-preview-script|stats-script|search-details))[^>]*>[\s\S]*?<\/script>/g, "")
    .replace(/<link rel="modulepreload"[^>]*>/g, "")
    .replace(/ data-rsc-[a-z-]+="[^"]*"/g, "")
    .replace(/ data-precedence="[^"]*"/g, "");
}

async function waitForHomepage() {
  for (let attempt = 0; attempt < 30; attempt += 1) {
    try {
      const response = await fetch(origin);
      if (response.ok) return response.text();
    } catch {
      // The server is still starting.
    }
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  throw new Error(`The production server did not become ready.\n${serverOutput}`);
}

try {
  const html = toStatic(await waitForHomepage());

  await rm(output, { recursive: true, force: true });
  await mkdir(output, { recursive: true });
  await cp(new URL("../dist/client/", import.meta.url), output, { recursive: true });
  await cp(new URL("../public/", import.meta.url), output, { recursive: true });
  await writeFile(new URL("index.html", output), html);

  for (const slug of caseStudySlugs) {
    const response = await fetch(`${origin}/work/${slug}`);
    if (!response.ok) throw new Error(`Case study /work/${slug}/ returned ${response.status}`);
    const page = toStatic(await response.text());
    const dir = new URL(`work/${slug}/`, output);
    await mkdir(dir, { recursive: true });
    await writeFile(new URL("index.html", dir), page);
  }

  const localResponse = await fetch(`${origin}/local-businesses`);
  if (!localResponse.ok) throw new Error(`/local-businesses/ returned ${localResponse.status}`);
  const localPage = withoutPortfolioCounter(withoutPortfolioFonts(toStatic(await localResponse.text())));
  if (!localPage.includes('src="/contact-form.js"')) throw new Error("The contact form's script is missing");
  if (!localPage.includes('src="/name-preview.js"')) throw new Error("The name preview's script is missing");
  if (!localPage.includes("/samples/repair-shop/")) throw new Error("Local business page export verification failed");

  const privacyResponse = await fetch(`${origin}/privacy`);
  if (!privacyResponse.ok) throw new Error(`/privacy/ returned ${privacyResponse.status}`);
  const privacyPage = withoutPortfolioCounter(withoutPortfolioFonts(toStatic(await privacyResponse.text())));
  for (const page of [localPage, privacyPage]) {
    if (!page.includes('src="/stats.js"') || page.includes("goatcounter")) throw new Error("The visit counter is wrong");
  }
  if (!localPage.includes('href="/privacy/"') || !privacyPage.includes("When you pay me")) {
    throw new Error("Privacy page export verification failed");
  }

  await cp(new URL("../dist/client/", import.meta.url), localOutput, { recursive: true });
  await rm(new URL("questbound/", localOutput), { recursive: true, force: true });
  await writeFile(new URL("index.html", localOutput), localPage);
  await mkdir(new URL("privacy/", localOutput), { recursive: true });
  await writeFile(new URL("privacy/index.html", localOutput), privacyPage);
  const samplePath = new URL("samples/repair-shop/index.html", localOutput);
  const sample = (await readFile(samplePath, "utf8")).replaceAll('href="/local-businesses/"', 'href="/"');
  if (sample.includes("/local-businesses/")) throw new Error("Sample page still links to the old path");
  await writeFile(samplePath, sample);

  // Help search engines find the pages. The sample is left out because it's a made-up shop.
  if (!localPage.includes('"@type":"WebSite"')) throw new Error("The search details are missing");
  const localUrls = [localSite, `${localSite}privacy/`];
  await writeFile(
    new URL("sitemap.xml", localOutput),
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${localUrls.map((url) => `  <url><loc>${url}</loc></url>`).join("\n")}
</urlset>
`,
  );
  await writeFile(new URL("robots.txt", localOutput), `User-agent: *\nAllow: /\n\nSitemap: ${localSite}sitemap.xml\n`);

  await mkdir(new URL("local-businesses/", output), { recursive: true });
  await writeFile(new URL("local-businesses/index.html", output), redirectPage(localSite));
  await writeFile(new URL("samples/repair-shop/index.html", output), redirectPage(`${localSite}samples/repair-shop/`));

  const written = await readFile(new URL("index.html", output), "utf8");
  if (!written.includes("Gala Productions") || !written.includes("Known State")) {
    throw new Error("Static export verification failed");
  }
  for (const slug of caseStudySlugs) {
    const page = await readFile(new URL(`work/${slug}/index.html`, output), "utf8");
    if (!page.includes("Feature tour")) throw new Error(`Case study ${slug} export verification failed`);
  }

  console.log("Self-hosted static export created at selfhost-dist/");
} finally {
  server.kill("SIGTERM");
}
