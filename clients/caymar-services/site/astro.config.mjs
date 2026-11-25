// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import vercel from "@astrojs/vercel";
import icon from "astro-icon";
import { INDEXED } from "./src/lib/routes.mjs";
import { readdirSync } from "node:fs";

// The shared base for every client site. Copied in by
// `python3 scripts/sample.py scaffold <slug>`, then the sample adds
// its own icon glyphs below. docs/DEPLOYMENT-STANDARD.md is the binding version
// of everything in here and says what was measured to arrive at it.
//
// Deliberately absent, each for a reason:
//
//   site:       set by the deploy stage from brief capabilities.domain. Astro
//               rejects an empty string, and a placeholder would be byte copied
//               into site/ by `sample.py promote` and ship a wrong canonical
//               URL silently.
//   redirects:  two upstream defects are open against generated redirect routes
//               combined with trailingSlash "always". A redirect a client needs
//               goes in vercel.json, and is checked with curl before it counts.
//
// The adapter major is pinned to the Astro major and they are not independently
// versionable: astro 5 takes @astrojs/vercel ^9, astro 6 takes ^10, astro 7
// takes ^11. Installing the adapter unpinned resolves to ^11 and the install
// fails on the peer dependency.
// The paths Google has indexed (brief must_not_change): the four service pages
// under /roofing/ and the seven counties under /service-areas/. The studio's
// tooling (the gate, lint, patch-check) addresses a page as
// src/pages/<page>.astro, so each page file stays flat and this injects the
// indexed path for it from the same file. The flat path it also renders is
// left out of the sitemap and 301s to the indexed one in vercel.json, so the
// only address a visitor or a crawler ever reaches is the one already indexed.
// Every internal link points at the indexed path. The map is src/lib/routes.mjs.
const FLAT = new Set(Object.keys(INDEXED).map((p) => `/${p}/`));
// Every page file, for the Spanish routes below.
const PAGES = readdirSync(new URL("./src/pages/", import.meta.url))
  .filter((f) => f.endsWith(".astro"))
  .map((f) => f.replace(/\.astro$/, ""));

function indexedPaths() {
  return {
    name: "caymar-indexed-paths",
    hooks: {
      "astro:config:setup": ({ injectRoute }) => {
        for (const [page, path] of Object.entries(INDEXED)) {
          injectRoute({ pattern: path.replace(/\/$/, ""), entrypoint: `./src/pages/${page}.astro` });
        }
        // Spanish (operator's change, 2026-11-23, src/lib/i18n.ts): every
        // page again under /es/, at its indexed path, from the same page file.
        // The page reads the language from the address.
        for (const page of PAGES) {
          const path = INDEXED[page] ?? (page === "index" ? "/" : `/${page}/`);
          injectRoute({ pattern: `/es${path}`.replace(/\/$/, ""), entrypoint: `./src/pages/${page}.astro` });
        }
      },
      // The flat copy of each page (/roof-replacement/) is a by-product of the
      // flat file layout the studio's tooling needs. vercel.json may not
      // carry redirects (docs/DEPLOYMENT-STANDARD.md), so rather than 301 the
      // flat path it is not shipped: only the indexed path answers.
      "astro:build:generated": async ({ dir }) => {
        const { rm } = await import("node:fs/promises");
        const { fileURLToPath } = await import("node:url");
        for (const flat of FLAT) {
          await rm(fileURLToPath(new URL(`.${flat}`, dir)), { recursive: true, force: true });
        }
      },
    },
  };
}

// site: below is the origin from brief capabilities.domain, written by the deploy stage.
export default defineConfig({
  site: "https://caymarservices.com",
  output: "static",
  trailingSlash: "always",
  build: { format: "directory" },
  adapter: vercel(),
  vite: { plugins: [tailwindcss()] },
  integrations: [
    indexedPaths(),
    sitemap({ filter: (url) => !FLAT.has(new URL(url).pathname) }),
    // Phosphor, one family, only the glyphs Caymar Roofing uses.
    icon({
      include: {
        ph: [
          "arrow-right",
          "arrow-up-right",
          "facebook-logo",
          "instagram-logo",
          "list",
          "x",
          "bank",
          "camera",
          "caret-down",
          "check-circle",
          "cloud-lightning",
          "drop",
          "envelope-simple",
          "house-line",
          "image",
          "magnifying-glass",
          "map-pin",
          "money",
          "phone",
          "receipt",
          "shield-check",
          "stack",
          "warning",
          "wrench",
        ],
      },
    }),
  ],
});
