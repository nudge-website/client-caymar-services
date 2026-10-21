// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import vercel from "@astrojs/vercel";
import icon from "astro-icon";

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
// site: below is the origin from brief capabilities.domain, written by the deploy stage.
export default defineConfig({
  site: "https://caymarservices.com",
  output: "static",
  trailingSlash: "always",
  build: { format: "directory" },
  adapter: vercel(),
  vite: { plugins: [tailwindcss()] },
  integrations: [
    sitemap(),
    // Phosphor, one family, only the glyphs Caymar Roofing uses.
    icon({
      include: {
        ph: [
          "arrow-right",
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
