/**
 * The one handler every form on the site posts to. Server only: each route
 * under src/pages/api/ is a short file that names its fields and calls
 * handle(). Copied from templates/forms/src/lib/forms.ts for this client, with
 * one change: the honeypot is read under either name the site's forms use
 * ("website" or "website_url"), because the request form kept the name the
 * old lead form had.
 *
 * What a visitor types is emailed to site.email through Resend, with their
 * own address as the reply-to, so answering a lead is pressing reply.
 *
 * Two variables, both server only and both set by the studio at deploy:
 *
 *   RESEND_API_KEY   this site's own Resend key, minted for it at deploy
 *   FORMS_FROM       the sender, on the domain verified in Resend
 *
 * Read from process.env when a request arrives, never import.meta.env, which
 * Vite would write into the bundle at build time.
 *
 * It answers JSON to the page's own script and, with no script, a 303 back to
 * the page at #<form>-sent or #<form>-failed. It never returns an error's
 * text: what went wrong is logged on Vercel.
 */
import type { APIContext } from "astro";
import { getEntry } from "astro:content";

/** The longest each field may be. Anything longer is not a person. */
const MAX: Record<string, number> = { name: 200, email: 254, phone: 40, address: 300, message: 5000 };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
/** The status anchors a form can point back at, by its hidden `form` field. */
const ANCHORS = new Set(["form", "signup", "report"]);

export interface FormSpec {
  /** The email's subject line, before the sender's name. */
  subject: string;
  /** Every field read, in the order the email lists them. */
  fields: string[];
  required: string[];
  /** The field that names the sender in the subject, when there is no `name`. */
  who?: string[];
}

export const methodNotAllowed = () => new Response(null, { status: 405, headers: { allow: "POST" } });

export async function handle(ctx: APIContext, spec: FormSpec): Promise<Response> {
  const json = (ctx.request.headers.get("accept") || "").includes("application/json");
  let anchor = "form";
  const reply = (ok: boolean, status = ok ? 200 : 400) => {
    if (json) {
      return new Response(JSON.stringify({ ok }), { status, headers: { "content-type": "application/json" } });
    }
    // Back to the page it came from, and only ever to this site.
    let path = "/";
    try {
      const ref = new URL(ctx.request.headers.get("referer") || "");
      if (ref.origin === ctx.url.origin) path = ref.pathname;
    } catch { /* no referer: home */ }
    return new Response(null, { status: 303, headers: { location: `${path}#${anchor}-${ok ? "sent" : "failed"}` } });
  };

  let form: FormData;
  try {
    form = await ctx.request.formData();
  } catch {
    return reply(false);
  }
  const a = String(form.get("form") || "");
  if (ANCHORS.has(a)) anchor = a;

  // The hidden field nobody can see. A person leaves it empty; a bot filling
  // every input does not, and is told it worked so it does not try again.
  if (String(form.get("website") || "").trim() || String(form.get("website_url") || "").trim()) return reply(true);

  const values: Record<string, string> = {};
  for (const f of spec.fields) {
    const v = String(form.get(f) ?? "").trim();
    if (v.length > (MAX[f] ?? 500)) return reply(false);
    values[f] = v;
  }
  if (spec.required.some((f) => !values[f])) return reply(false);
  if (values.email && !EMAIL.test(values.email)) return reply(false);

  const site = (await getEntry("site", "site"))?.data;
  const to = site?.email;
  const key = process.env.RESEND_API_KEY;
  const from = process.env.FORMS_FROM;
  if (!to || !key || !from) {
    console.error(`form '${spec.subject}': not configured (${[!to && "site.email", !key && "RESEND_API_KEY", !from && "FORMS_FROM"].filter(Boolean).join(", ")})`);
    return reply(false, 503);
  }

  const page = String(form.get("landing_page") || form.get("page") || "").slice(0, 200);
  const named = (spec.who ?? []).map((f) => values[f]).filter(Boolean).join(" ");
  const who = (values.name || named || values.email || "").replace(/[\r\n]+/g, " ");
  const text = [
    ...spec.fields.filter((f) => values[f]).map((f) => `${f[0].toUpperCase()}${f.slice(1)}: ${values[f]}`),
    "",
    `Sent from ${site?.name ?? "the website"}${page ? `, ${page}` : ""}. Reply to this email to answer them.`,
  ].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
      body: JSON.stringify({
        from: from.includes("<") ? from : `${site?.name ?? "Website"} <${from}>`,
        to: [to],
        reply_to: values.email || undefined,
        subject: `${spec.subject}${who ? `: ${who}` : ""}`.slice(0, 150),
        text,
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) {
      console.error(`form '${spec.subject}': Resend answered ${res.status}`);
      return reply(false, 502);
    }
  } catch (e) {
    console.error(`form '${spec.subject}': could not reach Resend (${(e as Error).name})`);
    return reply(false, 502);
  }
  return reply(true);
}
