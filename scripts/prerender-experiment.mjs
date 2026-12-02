// Experimental browser prerender. Starts its own preview unless PRERENDER_ORIGIN is set.
// Requires Playwright and its Chromium browser; deliberately not wired into postbuild yet.
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { chromium } from "playwright";
import { preview } from "vite";

let origin = process.env.PRERENDER_ORIGIN;
const root = process.cwd();
const pages = JSON.parse(await readFile(resolve(root, "src/data/pages.json"), "utf8"));
const media = JSON.parse(await readFile(resolve(root, "src/data/media.json"), "utf8"));
const collections = JSON.parse(await readFile(resolve(root, "src/data/collections.json"), "utf8"));
const site = JSON.parse(await readFile(resolve(root, "src/data/site.json"), "utf8")).site;
const routes = [...pages, { slug: "/branding" }, ...(collections.projects ?? []).map(p => ({ slug: p.href, seo: p.seo }))]
  .filter(p => p.slug === "/link" || p.seo?.robots?.index !== false)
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
  // Never capture expiring signed Mux credentials or depend on external players.
  await context.route("**/.netlify/functions/mux-token?*", route => route.abort());
  for (const route of new Set(routes)) {
    if (!route.startsWith("/") || route.includes("..")) throw new Error("Invalid route: " + route);
    const response = await page.goto(new URL(route, origin).href, { waitUntil: "domcontentloaded" });
    if (!response?.ok()) throw new Error("Route failed: " + route);
    await page.locator("#root main .page, #root main article, #root main h1, #root article.editorialBook").first().waitFor({ state: "attached", timeout: 20000 });
    await page.locator("#root .loader").first().waitFor({ state: "detached", timeout: 20000 });
    const snapshot = await page.locator("#root").evaluate((el, { media, route, email }) => {
      const copy = el.cloneNode(true);
      copy.querySelectorAll("script, iframe, .loader").forEach(node => node.remove());
      if (route === "/contact") {
        const section = copy.querySelector("#contact-default") || copy.querySelector("main");
        if (section) {
          const p = document.createElement("p");
          p.className = "staticContactFallback";
          p.style.cssText = "padding:1rem; text-align:center";
          p.append("Vous pouvez également me contacter directement par email à ");
          const link = document.createElement("a");
          link.href = "mailto:" + email;
          link.textContent = email;
          p.append(link, ".");
          section.prepend(p);
        }
      }
      // Use existing poster artwork instead of inactive native video controls.
      copy.querySelectorAll("video[poster]").forEach(video => {
        const image = document.createElement("img");
        image.className = video.className;
        image.setAttribute("style", video.getAttribute("style") || "");
        image.src = video.getAttribute("poster");
        const record = Object.values(media).find(item => item.src === video.getAttribute("src"));
        image.alt = record?.alt || "";
        image.loading = "lazy";
        video.replaceWith(image);
      });
      // Mux containers cannot initialize without JavaScript. Match their accessible
      // labels to the existing media registry and use project-specific artwork.
      const fallbackKeys = {
        "atmosphere_mobile-vid": "atmosphere-mobile-solo",
        "mdk-logo-evolution": "mdk-seo",
        "mdk-color-palette": "mdk-poster",
        "mdk-heartbeat": "mdk-seo",
        "mdk-heart-sea": "mdk-wall-poster",
        "mdk-rings": "mdk-poster"
      };
      copy.querySelectorAll('.media[data-media-type="mux"] [role="img"]').forEach(container => {
        const record = Object.values(media).find(item => item.type === "mux" && item.alt === container.getAttribute("aria-label"));
        const fallback = record && media[fallbackKeys[record.id]];
        container.replaceChildren();
        if (!fallback?.src) return;
        const image = document.createElement("img");
        image.src = fallback.src;
        image.alt = "";
        image.loading = "lazy";
        image.style.cssText = "width:100%;height:100%;object-fit:cover;display:block";
        container.append(image);
      });
      // Normalize transient animation state only in the static snapshot.
      copy.querySelectorAll("[style]").forEach(node => {
        if (node.style.opacity && Number(node.style.opacity) < 1) node.style.opacity = "1";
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
    }, { media, route, email: site.contact.email });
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
