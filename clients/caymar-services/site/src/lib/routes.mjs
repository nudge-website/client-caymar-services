/**
 * The paths Google has indexed for the pages that do not live at /<page>/
 * (brief must_not_change): the four service pages under /roofing/ and the
 * seven counties under /service-areas/. astro.config.mjs injects each of
 * these from the page's flat file, vercel.json 301s the flat path to it, and
 * Base.astro prints it as the canonical, so the flat copy never competes.
 */
export const INDEXED = {
  "roof-replacement": "/roofing/roof-replacement/",
  "roof-repair": "/roofing/roof-repair/",
  "roof-inspections": "/roofing/roof-inspections/",
  "storm-damage": "/roofing/storm-damage/",
  "orange-county": "/service-areas/orange-county/",
  "seminole-county": "/service-areas/seminole-county/",
  "osceola-county": "/service-areas/osceola-county/",
  "volusia-county": "/service-areas/volusia-county/",
  "lake-county": "/service-areas/lake-county/",
  "polk-county": "/service-areas/polk-county/",
  "flagler-county": "/service-areas/flagler-county/",
};
