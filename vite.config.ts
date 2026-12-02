import { fileURLToPath, URL } from "node:url";
import { existsSync } from "node:fs";
import { resolve, sep } from "node:path";

import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv, type Plugin } from "vite";

import muxTokenHandler from "./netlify/functions/mux-token.mjs";
import actionsData from "./src/data/actions.json";
import collectionsData from "./src/data/collections.json";
import globalBlocksData from "./src/data/globalBlocks.json";
import mediaData from "./src/data/media.json";
import { blockRegistrySchema, collectionsSchema } from "./src/data/schemas";
import siteData from "./src/data/site.json";

function validateStaticData() {
  collectionsSchema.parse(collectionsData);
  blockRegistrySchema.parse(globalBlocksData);
}

const escapeHtml = (value: string) => value
  .replaceAll("&", "&amp;")
  .replaceAll('"', "&quot;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;");

const areaTypeMap: Record<string, string> = {
  city: "City",
  region: "AdministrativeArea",
  country: "Country",
  place: "Place",
};

function muxTokenDevPlugin(): Plugin {
  return {
    name: "chow-mux-token-dev",
    apply: "serve",
    configureServer(server) {
      server.middlewares.use("/.netlify/functions/mux-token", async (req, res) => {
        try {
          const origin = `http://${req.headers.host ?? "localhost"}`;
          const request = new Request(new URL(req.url ?? "", origin), { method: req.method });
          const response = await muxTokenHandler(request);
          res.statusCode = response.status;
          response.headers.forEach((value, key) => res.setHeader(key, value));
          res.end(await response.text());
        } catch (error) {
          console.error("Unable to serve local Mux token", error);
          res.statusCode = 500;
          res.setHeader("Content-Type", "application/json; charset=utf-8");
          res.end(JSON.stringify({ error: "Video unavailable" }));
        }
      });
    },
  };
}

function staticPreviewRoutes(): Plugin {
  return {
    name: "chow-static-preview-routes",
    configurePreviewServer(server) {
      const out = resolve(server.config.root, server.config.build.outDir);
      server.middlewares.use((req, _res, next) => {
        if (req.method === "GET" || req.method === "HEAD") {
          const url = new URL(req.url ?? "/", "http://localhost");
          const path = url.pathname;
          const file = resolve(out, "." + path, "index.html");
          if (path !== "/" && !path.endsWith("/") && file.startsWith(out + sep) && existsSync(file)) {
            req.url = path + "/" + url.search;
          }
        }
        next();
      });
    },
  };
}

function seoIndexPlugin(): Plugin {
  const site = siteData.site;
  const seo = site.seo;
  const siteUrl = site.url.replace(/\/$/, "");
  const media = mediaData as Record<string, { type: string; src?: string; alt?: string; focalPoint?: { x: number; y: number } }>;
  const actions = actionsData as Record<string, { href?: string }>;
  const imageMedia = media[seo.defaultImage];
  if (!imageMedia || imageMedia.type !== "image" || !imageMedia.src) {
    throw new Error(`site.seo.defaultImage must reference image media: "${seo.defaultImage}"`);
  }
  const point = imageMedia.focalPoint;
  const position = !point ? "center" : point.y <= 35 ? "top" : point.y >= 65 ? "bottom" : point.x <= 35 ? "left" : point.x >= 65 ? "right" : "center";
  const imageParams = new URLSearchParams({ url: imageMedia.src, w: "1200", h: "630", fit: "cover", position, fm: "jpg", q: "85" });
  const imageUrl = `${siteUrl}/.netlify/images?${imageParams.toString()}`;
  const imageAlt = seo.imageAlt ?? imageMedia.alt ?? site.name;
  const businessId = `${siteUrl}/#business`;
  const creatorId = `${siteUrl}/#creator`;

  const sameAs = site.socials
    .map((id) => actions[id]?.href)
    .filter((href): href is string => Boolean(href && /^https?:\/\//.test(href)));

  const personalProfiles = sameAs.filter((href) => /linkedin\.com\/in\//i.test(href));
  const businessProfiles = sameAs.filter((href) => !personalProfiles.includes(href));

  const areaServed = (seo.areaServed ?? [])
    .filter((area) => area.name)
    .map((area) => ({ "@type": areaTypeMap[area.kind] ?? "Place", name: area.name }));

  const services = (seo.services ?? []).filter((service) => service.name);
  const creator = site.credits?.name
    ? {
        "@type": "Person",
        "@id": creatorId,
        name: site.credits.name,
        ...(personalProfiles.length ? { sameAs: personalProfiles } : {}),
        jobTitle: "Designer graphique et web",
        worksFor: { "@id": businessId },
      }
    : undefined;

  const business = {
    "@type": seo.organizationType,
    "@id": businessId,
    name: site.name,
    url: siteUrl,
    description: seo.defaultDescription,
    ...(site.contact.email ? { email: site.contact.email } : {}),
    ...(site.contact.phone ? { telephone: site.contact.phone } : {}),
    image: `${siteUrl}${media["chow-brand-preview"].src}`,
    logo: `${siteUrl}/assets/photos/brand/CHOWSTUDIO_Logo_Stacked_Orange.svg`,
    ...(businessProfiles.length ? { sameAs: businessProfiles } : {}),
    ...(creator ? { founder: { "@id": creatorId } } : {}),
    ...(site.contact.address.city || site.contact.address.country
      ? {
          address: {
            "@type": "PostalAddress",
            ...(site.contact.address.street ? { streetAddress: site.contact.address.street } : {}),
            ...(site.contact.address.postalCode ? { postalCode: site.contact.address.postalCode } : {}),
            addressRegion: "Île-de-France",
            ...(site.contact.address.country ? { addressCountry: site.contact.address.country } : {}),
          },
        }
      : {}),
    ...(areaServed.length ? { areaServed } : {}),
    ...(seo.knowsAbout?.length ? { knowsAbout: seo.knowsAbout } : {}),
    ...(services.length
      ? {
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: seo.offerCatalogName,
            itemListElement: services.map((service) => ({
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: service.name,
                ...(service.description ? { description: service.description } : {}),
                provider: { "@id": businessId },
                areaServed,
                audience: { "@type": "BusinessAudience", audienceType: "Entreprises, TPE et indépendants" },
              },
            })),
          },
        }
      : {}),
  };

  const structuredData = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      ...(creator ? [creator] : []),
      business,
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: site.name,
        description: seo.defaultDescription,
        inLanguage: site.defaultLocale,
        publisher: { "@id": businessId },
        ...(creator ? { creator: { "@id": creatorId } } : {}),
      },
    ],
  }).replaceAll("<", "\\u003c");

  const replacements: Record<string, string> = {
    __SITE_LANG__: site.defaultLocale,
    __THEME_COLOR__: seo.themeColor,
    __SEO_DESCRIPTION__: seo.defaultDescription,
    __SITE_URL__: siteUrl,
    __SITE_NAME__: site.name,
    __OG_LOCALE__: site.defaultLocale.replace("-", "_"),
    __SEO_TITLE__: seo.defaultTitle,
    __SEO_IMAGE__: imageUrl,
    __SEO_IMAGE_ALT__: imageAlt,
    __TWITTER_CARD__: seo.twitterCard,
  };

  return {
    name: "chow-seo-index",
    transformIndexHtml(html) {
      const withMetadata = Object.entries(replacements).reduce(
        (result, [token, value]) => result.replaceAll(token, escapeHtml(value)),
        html,
      );
      return withMetadata.replace("__STRUCTURED_DATA__", structuredData);
    },
  };
}

export default defineConfig(({ mode }) => {
  validateStaticData();

  if (mode === "development") Object.assign(process.env, loadEnv(mode, process.cwd(), "MUX_"));

  return {
    plugins: [staticPreviewRoutes(), seoIndexPlugin(), muxTokenDevPlugin(), react()],
    resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
    build: { target: "es2022", cssCodeSplit: true, sourcemap: false },
  };
});
