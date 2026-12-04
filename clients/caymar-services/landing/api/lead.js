// POST /api/lead: one lead from any landing page of this client.
//
// Every lead is written first to this project's own private Blob store, where
// nothing can lose it, and only then handed on (./_forward.js): to the
// client's CRM, a webhook, an email. A CRM that is down, refuses the key or
// has no way in (Vagaro, 2026-11-12: its API can only read and delete
// customers) never costs a lead, because the store already has it and
// /api/leads exports it. From the Bally Beauty Spa offer pages.
//
// A lead sent from the staging link (a preview deployment) is saved and passed
// on like any other, so a test send still proves the whole chain, but marked
// as a test (since 2026-11-17): the email's subject says so, /api/leads leaves
// it out, and the board counts none of them. Only a known preview is a test,
// never a guess, because a real lead marked as a test would vanish from the
// download.
import { put } from '@vercel/blob';
import OFFERS from './_offers.js';
import forward from './_forward.js';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^[+()\-.\s\d]{7,20}$/;
const FIELDS = { first_name: 60, last_name: 60, email: 120, phone: 30, message: 1000 };
const clean = (v, max) => String(v ?? '').replace(/[\u0000-\u001f<>]/g, ' ').trim().slice(0, max);

function isTest(req) {
  const host = String(req.headers['x-forwarded-host'] || req.headers.host || '').split(':')[0];
  if (/-staging\.vercel\.app$/.test(host)) return true;
  const env = process.env.VERCEL_ENV;
  return (env === 'preview' || env === 'development') && /\.vercel\.app$/.test(host);
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'method' });
  }

  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = {}; } }
  body = body || {};

  // A filled honeypot is a bot. Answer as if it worked, so it learns nothing.
  if (clean(body.company, 100)) return res.status(200).json({ ok: true });

  const offerId = clean(body.offer, 60);
  const offer = OFFERS.offers[offerId];
  if (!offer) return res.status(400).json({ ok: false, error: 'offer' });

  const given = body.fields && typeof body.fields === 'object' ? body.fields : {};
  const fields = {};
  for (const [k, max] of Object.entries(FIELDS)) if (given[k] != null) fields[k] = clean(given[k], max);
  if (fields.email) fields.email = fields.email.toLowerCase();
  for (const k of offer.required || []) if (!fields[k]) return res.status(400).json({ ok: false, error: k });
  if (fields.email && !EMAIL.test(fields.email)) return res.status(400).json({ ok: false, error: 'email' });
  if (fields.phone && !PHONE.test(fields.phone)) return res.status(400).json({ ok: false, error: 'phone' });

  const choice = clean(body.choice, 60);
  if (choice && !(offer.choices || {})[choice]) return res.status(400).json({ ok: false, error: 'choice' });

  const src = body.source && typeof body.source === 'object' ? body.source : {};
  const source = {};
  for (const k of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid', 'gclid', 'gbraid', 'wbraid', 'ttclid', 'msclkid', 'ref', 'land']) {
    if (src[k]) source[k] = clean(src[k], 200);
  }

  const lead = {
    created: new Date().toISOString(),
    ...fields,
    offer: offerId,
    offer_label: offer.label,
    choice: choice || null,
    choice_label: choice ? offer.choices[choice] : null,
    page: clean(body.page, 80),
    referrer: clean(body.referrer, 300),
    source,
    event_id: clean(body.event_id, 60),
    test: isTest(req),
    user_agent: clean(req.headers['user-agent'], 300),
    country: clean(req.headers['x-vercel-ip-country'], 4),
    region: clean(req.headers['x-vercel-ip-country-region'], 8),
  };

  const day = lead.created.slice(0, 10);
  const stamp = lead.created.replace(/[:.]/g, '-');
  try {
    await put(`leads/${day}/${stamp}-${offerId}.json`, JSON.stringify(lead, null, 2), {
      access: 'private', contentType: 'application/json', addRandomSuffix: true,
    });
  } catch (err) {
    console.error('lead not stored', err?.message);
    return res.status(500).json({ ok: false, error: 'store' });
  }

  // Stored. Whatever happens next is a bonus and never fails the visitor.
  try { await forward(lead, { client: OFFERS.client }); } catch (err) { console.error('lead stored, forward failed', err?.message); }
  return res.status(200).json({ ok: true });
}
