import type { APIRoute } from "astro";
import { handle, methodNotAllowed } from "../../../lib/forms";

export const prerender = false;

// The request form's visible and tracking fields, as RequestForm.astro posts them.
export const POST: APIRoute = (ctx) =>
  handle(ctx, {
    subject: "Roof request",
    fields: [
      "first_name", "last_name", "phone", "email", "street_address", "city", "zip",
      "roofing_need", "roof_age", "storm_damage", "insurance_claim", "payment_interest",
      "preferred_language", "best_time", "referral_source", "message", "consent",
      "division", "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content",
      "gclid", "fbclid", "campaign_type", "campaign_key", "target_zip", "referrer",
    ],
    required: ["first_name", "phone", "consent"],
    who: ["first_name", "last_name"],
  });
export const ALL: APIRoute = () => methodNotAllowed();
