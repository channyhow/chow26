import { readFile, writeFile, mkdir } from "node:fs/promises";
import { resolve } from "node:path";

const root = process.cwd();
const publicDir = resolve(root, "public");

const readJson = async (path) => JSON.parse(await readFile(resolve(root, path), "utf8"));
const escapeXml = (value = "") => String(value)
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&apos;");

const siteData = await readJson("src/data/site.json");
const pages = await readJson("src/data/pages.json");
const collections = await readJson("src/data/collections.json");
const site = siteData.site;
const seo = site.seo;
const pwa = site.pwa;
const baseUrl = site.url.replace(/\/$/, "");
const privateRoutes = ["/system", "/branding/moodboards", "/netlify-forms.html"];
const projectPages = (collections.projects ?? []).map((project) => ({
  id: `project-${project.id}`,
  slug: project.href,
  seo: project.seo,
}));
const brandbook = { id: "brandbook", slug: "/branding", seo: { title: "Identité visuelle et charte graphique | CHOW STUDIO", description: "Explorez l’univers graphique de CHOW STUDIO : stratégie de marque, logotype, typographies, couleurs, direction artistique et système graphique.", image: "chow-brand-preview" } };
const indexablePages = [...pages, ...projectPages, brandbook].filter(
  (page) => page.seo?.robots?.index !== false && !privateRoutes.includes(page.slug),
);

const manifest = {
  id: "/",
  name: pwa.name,
  short_name: pwa.shortName,
  description: pwa.description,
  lang: site.defaultLocale,
  start_url: pwa.startUrl,
  scope: "/",
  display: pwa.display,
  categories: ["design", "business"],
  prefer_related_applications: false,
  background_color: siteData.theme.colors.secondary,
  theme_color: seo.themeColor,
  icons: [
    { src: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png", purpose: "any" },
    { src: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png", purpose: "any" },
    { src: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
  ],
};

const robots = [
  "User-agent: *",
  "Allow: /",
  ...privateRoutes.map((route) => `Disallow: ${route}`),
  `Sitemap: ${baseUrl}/sitemap.xml`,
  "",
].join("\n");

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...indexablePages.map((page) => {
    const canonical = page.seo?.canonical ?? `${baseUrl}${page.slug === "/" ? "" : page.slug}`;
    return `  <url><loc>${escapeXml(canonical)}</loc></url>`;
  }),
  "</urlset>",
  "",
].join("\n");

const areas = (seo.areaServed ?? []).map((area) => area.name).filter(Boolean);
const expertise = (seo.knowsAbout ?? []).filter(Boolean);
const services = (seo.services ?? []).filter((service) => service.name);
const pageLink = (page) => {
  const url = page.seo?.canonical ?? `${baseUrl}${page.slug}`;
  const label = (page.seo?.title ?? page.id).replace(/\\s*\\|\\s*CHOW STUDIO$/i, "");
  return `- [${label}](${url})${page.seo?.description ? `: ${page.seo.description}` : ""}`;
};
const mainPages = indexablePages.filter((page) => ["/", "/studio", "/projets", "/contact", "/branding"].includes(page.slug));
const portfolioPages = indexablePages.filter((page) => page.id.startsWith("project-"));
const otherPages = indexablePages.filter((page) => !mainPages.includes(page) && !portfolioPages.includes(page));

const llms = [
  `# ${site.name}`,
  "",
  `> ${seo.defaultDescription}`,
  "",
  `CHOW STUDIO est un studio indépendant fondé par ${site.credits.name}, qui réunit design graphique, direction artistique et développement web sur mesure.`,
  "Le studio accompagne les entreprises, TPE et indépendants dans la création ou l’évolution de leur communication visuelle.",
  "Basé en Île-de-France, le studio intervient partout en France, avec un ancrage particulier à la Réunion.",
  "",
  "## Services",
  "",
  ...services.map((service) => `- ${service.name}${service.description ? `: ${service.description}` : ""}`),
  "",
  "## Pages principales",
  "",
  ...mainPages.map(pageLink),
  "",
  "## Portfolio",
  "",
  "Les projets présentés peuvent inclure des réalisations clients et des concepts de création. Se référer à chaque fiche pour connaître le contexte du projet.",
  "",
  ...portfolioPages.map(pageLink),
  "",
  "## Expertise et zones d’intervention",
  "",
  `- Expertise : ${expertise.join(", ")}.`,
  `- Zones d’intervention : ${areas.join(", ")}.`,
  "",
  "## Contact",
  "",
  `- [Présenter un projet ou demander un devis](${baseUrl}/contact)`,
  ...(site.contact.email ? [`- E-mail : ${site.contact.email}`] : []),
  "",
  "## Optional",
  "",
  ...otherPages.map(pageLink),
  "",
].join("\n");

await mkdir(publicDir, { recursive: true });
await Promise.all([
  writeFile(resolve(publicDir, "site.webmanifest"), `${JSON.stringify(manifest, null, 2)}\n`),
  writeFile(resolve(publicDir, "robots.txt"), robots),
  writeFile(resolve(publicDir, "sitemap.xml"), sitemap),
  writeFile(resolve(publicDir, "llms.txt"), llms),
]);

console.log(`SEO assets generated: ${indexablePages.length} indexable URLs; ${privateRoutes.length} private routes excluded.`);
