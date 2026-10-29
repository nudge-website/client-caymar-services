import type { APIRoute } from "astro";

// Front end only for now (operator, 2026-10-29): the checklist signup is
// connected later as an integration. Prerendered placeholder, no server code.
// Replace with a real handler (prerender = false) when the destination exists.
export const GET: APIRoute = () =>
  new Response(JSON.stringify({ ok: false, connected: false }), {
    headers: { "content-type": "application/json" },
  });
