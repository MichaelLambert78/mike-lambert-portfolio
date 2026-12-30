import { spawn } from "node:child_process";
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import process from "node:process";

const port = 4178;
const origin = `http://127.0.0.1:${port}`;
const output = new URL("../selfhost-dist/", import.meta.url);
// The local business page and its sample as a site of their own, ready for a separate domain.
const localOutput = new URL("../selfhost-dist-local/", import.meta.url);

const server = spawn(
  process.execPath,
  ["node_modules/vinext/dist/cli.js", "start", "--port", String(port), "--hostname", "127.0.0.1"],
  { stdio: ["ignore", "pipe", "pipe"] },
);

let serverOutput = "";
server.stdout.on("data", (chunk) => { serverOutput += chunk; });
server.stderr.on("data", (chunk) => { serverOutput += chunk; });

// Case-study pages exported alongside the homepage. Keep in sync with app/projects.ts.
const caseStudySlugs = ["gala-productions", "mariah-films", "known-state", "job-watch", "homeledger", "questbound"];

function toStatic(html) {
  // This portfolio has no client-side state. Removing the Vinext runtime turns
  // the server-rendered response into a portable static document for nginx.
  // Keep the explicitly marked GoatCounter script for privacy-friendly traffic
  // analytics while stripping the framework runtime.
  return html
    .replace(/<script(?![^>]*data-goatcounter)[^>]*>[\s\S]*?<\/script>/g, "")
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
  const localPage = toStatic(await localResponse.text());
  if (!localPage.includes("/samples/repair-shop/")) throw new Error("Local business page export verification failed");
  await mkdir(new URL("local-businesses/", output), { recursive: true });
  await writeFile(new URL("local-businesses/index.html", output), localPage);

  await rm(localOutput, { recursive: true, force: true });
  await cp(new URL("../dist/client/", import.meta.url), localOutput, { recursive: true });
  await writeFile(new URL("index.html", localOutput), localPage);
  await rm(new URL("questbound/", localOutput), { recursive: true, force: true });
  const samplePath = new URL("samples/repair-shop/index.html", localOutput);
  const sample = (await readFile(samplePath, "utf8")).replaceAll('href="/local-businesses/"', 'href="/"');
  if (sample.includes("/local-businesses/")) throw new Error("Standalone sample page still links to the portfolio path");
  await writeFile(samplePath, sample);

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
