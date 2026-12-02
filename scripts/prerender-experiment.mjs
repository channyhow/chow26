// Experimental browser prerender. Starts its own preview unless PRERENDER_ORIGIN is set.
// Requires Playwright and its Chromium browser; deliberately not wired into postbuild yet.
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { chromium } from "playwright";
import { preview } from "vite";

let origin = process.env.PRERENDER_ORIGIN;
const root = process.cwd();
const pages = JSON.parse(await readFile(resolve(root, "src/data/pages.json"), "utf8"));
const collections = JSON.parse(await readFile(resolve(root, "src/data/collections.json"), "utf8"));
const routes = [...pages, ...(collections.projects ?? []).map(p => ({ slug: p.href, seo: p.seo }))]
  .filter(p => p.seo?.robots?.index !== false && p.slug !== "/link")
  .map(p => p.slug);
let server;
let browser;
const snapshots = [];
try {
  if (!origin) {
    server = await preview({ preview: { host: "127.0.0.1", port: 4174, strictPort: true, open: false } });
    origin = "http://127.0.0.1:4174";
  }
  browser = await chromium.launch();
  const context = await browser.newContext({ reducedMotion: "reduce", serviceWorkers: "block", viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  for (const route of new Set(routes)) {
    if (!route.startsWith("/") || route.includes("..")) throw new Error("Invalid route: " + route);
    const response = await page.goto(new URL(route, origin).href, { waitUntil: "domcontentloaded" });
    if (!response?.ok()) throw new Error("Route failed: " + route);
    await page.locator("#root main .page, #root main article, #root main h1").first().waitFor({ state: "attached", timeout: 20000 });
    await page.locator("#root .loader").first().waitFor({ state: "detached", timeout: 20000 });
    const snapshot = await page.locator("#root").evaluate(el => {
      const copy = el.cloneNode(true);
      copy.querySelectorAll("script, iframe, .loader").forEach(node => node.remove());
      // Normalize transient animation state only in the static snapshot.
      copy.querySelectorAll("[style]").forEach(node => {
        if (node.style.opacity === "0") node.style.removeProperty("opacity");
        if (node.matches(".textBlock, .textBlock *, .section__scrollLayer")) {
          node.style.removeProperty("transform");
          node.style.removeProperty("filter");
        }
      });
      copy.querySelectorAll("header.header, header.header *").forEach(node => {
        node.removeAttribute("inert");
      });
      copy.querySelectorAll("header.header").forEach(node => node.removeAttribute("data-hidden"));
      return { html: copy.innerHTML, text: copy.textContent.trim(), headings: copy.querySelectorAll("h1,h2").length };
    });
    if (snapshot.text.length < 150 || !snapshot.headings) throw new Error("Incomplete content: " + route);
    const file = resolve(root, "dist", route.slice(1), "index.html");
    const shell = await readFile(file, "utf8");
    if (!shell.includes('<div id="root"></div>')) throw new Error("Expected empty root: " + route);
    snapshots.push({ file, html: shell.replace('<div id="root"></div>', () => '<div id="root">' + snapshot.html + '</div>') });
    console.log("Captured", route, snapshot.text.length, "characters");
  }
  // Opt-in writes only after every route passes. Default is a dry run.
  if (process.argv.includes("--write")) {
    for (const snapshot of snapshots) await writeFile(snapshot.file, snapshot.html);
  }
  console.log(process.argv.includes("--write") ? "Snapshots written" : "Dry run complete; no files modified");
} finally {
  try { await browser?.close(); } finally {
    if (server) await new Promise((resolve, reject) => server.httpServer.close(error => error ? reject(error) : resolve()));
  }
}
