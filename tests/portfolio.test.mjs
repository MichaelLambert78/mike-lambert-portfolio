import assert from "node:assert/strict";
import { access } from "node:fs/promises";
import test from "node:test";

async function renderPortfolio(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${path}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("renders the branded portfolio and project catalog", async () => {
  const response = await renderPortfolio();

  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();

  assert.match(html, /<title>Mike Lambert — Projects<\/title>/);
  assert.match(html, /ml-logo-192\.png/);
  assert.match(html, /Known State/);
  assert.match(html, /Job Watch/);
  assert.match(html, /HomeLedger/);
  assert.match(html, /Questbound/);
  assert.match(html, /Mariah Films/);
  assert.match(html, /Gala Productions/);
  assert.match(html, /github\.com\/MichaelLambert78/);
});

test("renders a case study page for every project", async () => {
  for (const slug of ["known-state", "job-watch", "homeledger", "questbound", "mariah-films", "gala-productions"]) {
    const response = await renderPortfolio(`/work/${slug}`);
    assert.equal(response.status, 200, slug);
    const html = await response.text();
    assert.match(html, /The challenge/);
    assert.match(html, /Feature tour/);
    assert.match(html, /Before and after/);
    if (slug === "known-state") assert.match(html, /knownstate-demo\.waffle-cloud\.com/);
  }
});

test("links the homepage to each case study", async () => {
  const html = await (await renderPortfolio()).text();
  assert.match(html, /What I can do, with proof/);
  for (const slug of ["known-state", "job-watch", "homeledger", "questbound", "mariah-films", "gala-productions"]) {
    assert.match(html, new RegExp(`href="/work/${slug}/"`));
  }
});

test("emits the production brand assets", async () => {
  const assets = [
    "../dist/client/brand/ml-logo-192.png",
    "../dist/client/brand/ml-favicon.ico",
    "../dist/client/brand/ml-favicon-32.png",
    "../dist/client/brand/ml-apple-touch-icon.png",
    "../dist/client/fonts/space-grotesk-latin-var.woff2",
    "../dist/client/questbound/old-road.webp",
    "../dist/client/questbound/exploration.webp",
  ];

  await Promise.all(
    assets.map((asset) => access(new URL(asset, import.meta.url))),
  );
});
