// GET /api/leads?key=...&format=csv|import|json[&since=YYYY-MM-DD][&offer=<page>][&tests=1][&all=1]
//
// Every lead stored by /api/lead, deduplicated by email (or phone) and offer
// (the first wins). `import` is the shape most CRMs' contact import takes
// (first name, last name, email, phone, notes): Vagaro's, GoHighLevel's,
// HubSpot's, so a week of leads goes into a CRM with no way in as one file. Protected by
// LEADS_KEY, a long random value set on the Vercel project and nowhere else.
//
// Leads sent from the staging link are tests and are left out unless tests=1.
// all=1 skips the deduplication, for the board's Tracking & analytics tab
// (scripts/analytics.mjs), which counts a person once a day itself.
import { list, get } from '@vercel/blob';
import { timingSafeEqual } from 'node:crypto';

function allowed(given) {
  const want = process.env.LEADS_KEY || '';
  if (!want || !given) return false;
  const a = Buffer.from(String(given)), b = Buffer.from(want);
  return a.length === b.length && timingSafeEqual(a, b);
}

const cell = (v) => {
  const s = String(v ?? '');
  // A leading = + - @ would run as a formula in a spreadsheet: neutralise it.
  const safe = /^[=+\-@]/.test(s) ? `'${s}` : s;
  return /[",\n]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
};
const csv = (rows) => rows.map((r) => r.map(cell).join(',')).join('\r\n') + '\r\n';

async function readAll(since) {
  const blobs = [];
  let cursor;
  do {
    const page = await list({ prefix: 'leads/', cursor, limit: 1000 });
    blobs.push(...page.blobs);
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);

  const wanted = blobs.filter((b) => !since || b.pathname.slice(6, 16) >= since);
  const leads = await Promise.all(wanted.map(async (b) => {
    const r = await get(b.pathname, { access: 'private', useCache: false });
    if (!r || r.statusCode !== 200) return null;
    try { return JSON.parse(await new Response(r.stream).text()); } catch { return null; }
  }));
  return leads.filter(Boolean).sort((a, b) => a.created.localeCompare(b.created));
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex');
  const key = req.headers['x-leads-key'] || req.query.key;
  if (!allowed(key)) return res.status(401).json({ ok: false, error: 'key' });

  const since = /^\d{4}-\d{2}-\d{2}$/.test(req.query.since || '') ? req.query.since : '';
  const format = ['csv', 'import', 'json'].includes(req.query.format) ? req.query.format : 'csv';

  let leads;
  try { leads = await readAll(since); } catch (err) {
    console.error('leads read failed', err?.message);
    return res.status(500).json({ ok: false, error: 'store' });
  }

  const offer = /^[a-z0-9-]{1,60}$/.test(req.query.offer || '') ? req.query.offer : '';
  if (offer) leads = leads.filter((l) => l.offer === offer);
  if (req.query.tests !== '1') leads = leads.filter((l) => !l.test);
  const seen = new Set();
  const unique = req.query.all === '1' ? leads : leads.filter((l) => {
    const k = `${l.email || l.phone}|${l.offer}`;
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });

  if (format === 'json') return res.status(200).json({ ok: true, count: unique.length, leads: unique });

  const day = new Date().toISOString().slice(0, 10);
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  if (format === 'import') {
    res.setHeader('Content-Disposition', `attachment; filename="leads-import-${day}.csv"`);
    const rows = [['First Name', 'Last Name', 'Email', 'Mobile Phone', 'Notes']];
    for (const l of unique) {
      const choice = l.choice_label || l.addon_label;   // addon_label: leads stored before the builder (Bally, 2026-11-12)
      const note = `${l.offer_label}${choice ? `: ${choice}` : ''}. From the landing page on ${l.created.slice(0, 10)}${l.source?.utm_campaign ? `, campaign ${l.source.utm_campaign}` : ''}.${l.message ? ` Message: ${l.message}` : ''}`;
      rows.push([l.first_name || '', l.last_name || '', l.email || '', l.phone || '', note]);
    }
    return res.status(200).send(csv(rows));
  }

  res.setHeader('Content-Disposition', `attachment; filename="leads-${day}.csv"`);
  const rows = [['created', 'first_name', 'last_name', 'email', 'phone', 'offer', 'choice', 'message', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'fbclid', 'gclid', 'page', 'country', 'region']];
  for (const l of unique) {
    rows.push([l.created, l.first_name, l.last_name, l.email, l.phone, l.offer_label, l.choice_label || l.addon_label || '', l.message, l.source?.utm_source, l.source?.utm_medium, l.source?.utm_campaign, l.source?.utm_content, l.source?.fbclid, l.source?.gclid, l.page, l.country, l.region]);
  }
  return res.status(200).send(csv(rows));
}
