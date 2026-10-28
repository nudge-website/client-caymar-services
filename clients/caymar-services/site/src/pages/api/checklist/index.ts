import type { APIRoute } from "astro";
import { handle, methodNotAllowed } from "../../../lib/forms";

export const prerender = false;

export const POST: APIRoute = (ctx) =>
  handle(ctx, { subject: "Checklist request", fields: ["email"], required: ["email"] });
export const ALL: APIRoute = () => methodNotAllowed();
