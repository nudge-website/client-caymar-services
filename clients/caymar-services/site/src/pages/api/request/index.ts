import type { APIRoute } from "astro";

// Front end only for now (operator, 2026-10-29): the lead destination (Julio's
// system) is connected later as an integration. Until then this route is a
// prerendered placeholder, so the site ships as static files with no server
// code. A POST to it is refused and the form shows its "could not send" line.
// Replace with a real handler (prerender = false) when the endpoint exists,
// and declare it in brief capabilities.forms.
export const GET: APIRoute = () =>
  new Response(JSON.stringify({ ok: false, connected: false }), {
    headers: { "content-type": "application/json" },
  });
