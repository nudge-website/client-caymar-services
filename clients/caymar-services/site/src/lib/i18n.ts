/**
 * English and Spanish (operator's change, 2026-11-23: "add an eng to spanish
 * toggle on the header bar and translate the content of every page").
 *
 * English stays where it is, at every path Google has indexed. Spanish is the
 * same page under /es/ (/es/, /es/roofing/storm-damage/, ...), rendered from
 * the same page file: astro.config.mjs injects the /es/ route for each one,
 * and the page reads its words from the Spanish twin of its content entry.
 *
 *   src/content/site/site.yaml       ->  src/content/site/es/site.yaml
 *   src/content/pages/<page>.yaml    ->  src/content/pages/es/<page>.yaml
 *   src/content/items/<item>.yaml    ->  src/content/items/es/<item>.yaml
 *
 * The language is read from the address, so no template carries a word of
 * either language: every string is still content.
 */
export type Lang = "en" | "es";

export function langOf(url: URL): Lang {
  return url.pathname === "/es" || url.pathname.startsWith("/es/") ? "es" : "en";
}

/** The content id of an entry in this language: "home" or "es/home". */
export function idFor(lang: Lang, id: string): string {
  return lang === "es" ? `es/${id}` : id;
}

/** Whether a collection entry (items, reviews, faqs) belongs to this language. */
export function inLang(id: string, lang: Lang): boolean {
  return id.startsWith("es/") === (lang === "es");
}

/** The English path for a path in either language. */
export function toEn(path: string): string {
  if (path === "/es" || path === "/es/") return "/";
  return path.startsWith("/es/") ? path.slice(3) : path;
}

/** The Spanish path for a path in either language. */
export function toEs(path: string): string {
  const en = toEn(path);
  return en === "/" ? "/es/" : `/es${en}`;
}

/** The same page in the other language. */
export function otherPath(url: URL): string {
  return langOf(url) === "es" ? toEn(url.pathname) : toEs(url.pathname);
}
