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

test("lists client work first on the homepage", async () => {
  const html = await (await renderPortfolio()).text();
  const grid = html.slice(html.indexOf('id="work"'), html.indexOf('id="capabilities"'));
  const order = [...grid.matchAll(/class="work-card" href="\/work\/([^/]+)\/"/g)].map((match) => match[1]);
  assert.deepEqual(order.slice(0, 3), ["mariah-films", "gala-productions", "known-state"]);
});

test("renders the local business page", async () => {
  const response = await renderPortfolio("/local-businesses");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /<title>Website design in Escondido and San Marcos — North County Websites<\/title>/);
  assert.match(html, /\/mariah\/home-tall\.webp/);
  assert.doesNotMatch(html, /Sample data/);
  assert.match(html, /id="testimonials"[\s\S]*I highly recommend him\.[\s\S]*James H\., President and COO, Gala Productions/);
  const details = JSON.parse(html.match(/<script[^>]*data-search-details[^>]*>([\s\S]*?)<\/script>/)[1]);
  assert.equal(details["@graph"][0].name, "North County Websites");
  assert.doesNotMatch(JSON.stringify(details), /streetAddress/);
  assert.match(html, /href="\/samples\/repair-shop\/"/);
  assert.match(html, /mailto:mike@northcountywebsites\.com\?subject=/);
  assert.match(html, /<form[^>]*action="\/contact\/send"/);
  assert.match(html, /data-name-preview[\s\S]*data-preview-page[\s\S]*src="\/name-preview\.js"/);
  for (const field of ["name", "business", "email", "message"]) {
    assert.match(html, new RegExp(`<(input|textarea)(?=[^>]*required)[^>]*name="${field}"`), field);
  }
  assert.doesNotMatch(html, /mailto:(?!mike@northcountywebsites\.com)/);
  assert.match(await (await renderPortfolio()).text(), /href="https:\/\/northcountywebsites\.com\/"/);
});

test("renders the privacy page, linked only from the local business site", async () => {
  const response = await renderPortfolio("/privacy");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /<title>Privacy — North County Websites<\/title>/);
  assert.match(html, /<link rel="canonical" href="https:\/\/northcountywebsites\.com\/privacy\/"/);
  assert.doesNotMatch(html, /mailto:(?!mike@northcountywebsites\.com)/);
  assert.match(await (await renderPortfolio("/local-businesses")).text(), /href="\/privacy\/"/);
  assert.doesNotMatch(await (await renderPortfolio()).text(), /href="\/privacy\/"/);
});

test("emits the production brand assets", async () => {
  const assets = [
    "../dist/client/brand/ml-logo-192.png",
    "../dist/client/brand/ml-favicon.ico",
    "../dist/client/brand/ml-favicon-32.png",
    "../dist/client/brand/ml-apple-touch-icon.png",
    "../dist/client/fonts/space-grotesk-latin-var.woff2",
    "../dist/client/contact-form.js",
    "../dist/client/name-preview.js",
    "../dist/client/stats.js",
    "../dist/client/fonts/archivo-latin-var.woff2",
    "../dist/client/samples/repair-shop/spark-plug.webp",
    "../dist/client/samples/repair-shop/index.html",
    "../dist/client/samples/repair-shop/preview.webp",
    "../dist/client/mariah/home.webp",
    "../dist/client/mariah/work.webp",
    "../dist/client/questbound/old-road.webp",
    "../dist/client/questbound/exploration.webp",
  ];

  await Promise.all(
    assets.map((asset) => access(new URL(asset, import.meta.url))),
  );
});
