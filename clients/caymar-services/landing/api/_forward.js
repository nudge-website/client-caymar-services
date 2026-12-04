// Where a stored lead goes next. The studio-landing skill rewrites this file
// for a client whose CRM the studio has a playbook for (references/
// integrations/); the default below covers what needs no code at all:
//
//   LEAD_WEBHOOK_URL   POST the lead as JSON (a CRM's inbound webhook: GoHighLevel,
//                      Zapier, Make, HubSpot workflows). Kept in the studio's
//                      secret store and set on the Vercel project by landing.mjs.
//   RESEND_API_KEY, FORMS_FROM, LEAD_NOTIFY_TO
//                      an email to the client per lead (references/integrations/resend.md).
//   CC_CLIENT_ID, CC_CLIENT_SECRET, CC_REFRESH_TOKEN, CC_LIST_ID
//                      the lead added to one Constant Contact list, with no email
//                      sent (references/integrations/constant-contact.md). Set by
//                      landing.mjs only when the integration was granted
//                      contacts.write.
//
// Each one is tried on its own and a failure is logged, never thrown: the
// lead is already in the store.
export default async function forward(lead, { client = '' } = {}) {
  const jobs = [];
  if (lead.email && process.env.CC_REFRESH_TOKEN && process.env.CC_LIST_ID && process.env.CC_CLIENT_ID && process.env.CC_CLIENT_SECRET) {
    jobs.push(constantContact(lead));
  }
  if (process.env.LEAD_WEBHOOK_URL) {
    jobs.push(fetch(process.env.LEAD_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(lead),
    }).then((r) => { if (!r.ok) console.error('webhook answered', r.status); }));
  }
  if (process.env.RESEND_API_KEY && process.env.FORMS_FROM && process.env.LEAD_NOTIFY_TO) {
    const name = [lead.first_name, lead.last_name].filter(Boolean).join(' ') || lead.email || 'someone';
    const lines = [
      `New lead from the ${lead.offer_label} page${lead.choice_label ? ` (${lead.choice_label})` : ''}`,
      '',
      ...['first_name', 'last_name', 'email', 'phone', 'message'].filter((k) => lead[k]).map((k) => `${k.replace('_', ' ')}: ${lead[k]}`),
      `Campaign: ${lead.source?.utm_campaign || 'not tagged'}`,
      `Page: ${lead.page}`,
      ...(lead.test ? ['', 'This was sent from the staging link, so it is a test and is not counted.'] : []),
    ];
    jobs.push(fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'content-type': 'application/json' },
      body: JSON.stringify({
        from: process.env.FORMS_FROM,
        to: process.env.LEAD_NOTIFY_TO.split(',').map((s) => s.trim()).filter(Boolean),
        ...(lead.email ? { reply_to: lead.email } : {}),
        subject: `${lead.test ? '[Test] ' : ''}New lead: ${name}, ${lead.offer_label}${client ? ` (${client})` : ''}`,
        text: lines.join('\n'),
      }),
    }).then((r) => { if (!r.ok) console.error('resend answered', r.status); }));
  }
  const results = await Promise.allSettled(jobs);
  for (const r of results) if (r.status === 'rejected') console.error('forward failed', r.reason?.message);
}

// A new contact is created on the list asking for implicit permission: they
// gave their email to start an account, not to be mailed. Constant Contact
// records explicit for a contact who typed their own details (create_source
// Contact), measured on payearned on 2026-11-27, so the list carries no
// automation unless the client chooses one. Someone already in the
// account (409) is only added to the list, and nothing else about them is
// touched, their email permission least of all. sign_up_form is not used:
// it records explicit consent and can resubscribe someone who unsubscribed.
//
// Constant Contact answers 429 to renewals that come close together (the third
// inside a second, measured on payearned on 2026-11-27), so the access token
// is kept while the function stays warm, and a 429 is tried once more after a
// second. Only once, and only a second: lead.js answers the visitor after the
// lead is forwarded, so a pause here is a pause before they go to sign up.
let ccAccess = null;

async function ccPatient(send) {
  const res = await send();
  if (res.status !== 429) return res;
  await new Promise((r) => setTimeout(r, 1000));
  return send();
}

async function ccToken() {
  if (ccAccess && ccAccess.until > Date.now()) return ccAccess.token;
  const basic = Buffer.from(`${process.env.CC_CLIENT_ID}:${process.env.CC_CLIENT_SECRET}`).toString('base64');
  const tok = await ccPatient(() => fetch('https://authz.constantcontact.com/oauth2/default/v1/token', {
    method: 'POST',
    headers: { Authorization: `Basic ${basic}`, 'content-type': 'application/x-www-form-urlencoded', accept: 'application/json' },
    body: new URLSearchParams({ grant_type: 'refresh_token', refresh_token: process.env.CC_REFRESH_TOKEN }),
  }));
  const json = tok.ok ? await tok.json() : {};
  if (!json.access_token) throw new Error(`constant contact token answered ${tok.status}`);
  ccAccess = { token: json.access_token, until: Date.now() + Math.max(0, (Number(json.expires_in) || 3600) - 60) * 1000 };
  return ccAccess.token;
}

// Where the lead came from goes on a new contact too: the four UTMs the page
// kept for the visit (lead.source) fill the Constant Contact custom fields of
// the same name (label or name utm_source, utm_medium, utm_campaign,
// utm_content), each one only when both the field and the value exist. Found
// by name, so a field the operator makes later is filled with no redeploy:
// looked up once per warm function, again after ten minutes (one after a
// failed lookup). An existing contact keeps what it has: the first source
// that brought them is the one their record shows. Asked for by PAYearned,
// 2026-12-01, so every lead in Constant Contact says which ad it came from.
const UTM = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'];
let ccFields = null;

async function ccUtmFields(api) {
  if (ccFields && ccFields.until > Date.now()) return ccFields.ids;
  const ids = {};
  const res = await api('/contact_custom_fields?limit=100');
  const slug = (v) => String(v || '').trim().toLowerCase().replace(/[^a-z0-9]+/g, '_');
  if (res.ok) {
    for (const f of (await res.json()).custom_fields || []) {
      for (const k of UTM) if (!ids[k] && (slug(f.name) === k || slug(f.label) === k)) ids[k] = f.custom_field_id;
    }
  }
  ccFields = { ids, until: Date.now() + (res.ok ? 10 : 1) * 60 * 1000 };
  return ids;
}

async function constantContact(lead) {
  const access = await ccToken();
  const api = (path, body) => ccPatient(() => fetch(`https://api.cc.email/v3${path}`, {
    method: body ? 'POST' : 'GET',
    headers: { Authorization: `Bearer ${access}`, accept: 'application/json', ...(body ? { 'content-type': 'application/json' } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  }));
  const list = process.env.CC_LIST_ID;
  const fields = lead.source && UTM.some((k) => lead.source[k]) ? await ccUtmFields(api) : {};
  const custom = UTM.filter((k) => fields[k] && lead.source[k]).map((k) => ({ custom_field_id: fields[k], value: String(lead.source[k]).slice(0, 255) }));
  const made = await api('/contacts', {
    email_address: { address: lead.email, permission_to_send: 'implicit' },
    ...(lead.first_name ? { first_name: lead.first_name.slice(0, 50) } : {}),
    ...(lead.last_name ? { last_name: lead.last_name.slice(0, 50) } : {}),
    create_source: 'Contact',
    list_memberships: [list],
    ...(custom.length ? { custom_fields: custom } : {}),
  });
  if (made.ok) return;
  if (made.status !== 409) throw new Error(`constant contact answered ${made.status}`);
  const found = await api(`/contacts?email=${encodeURIComponent(lead.email)}&status=all`);
  const id = found.ok ? (await found.json()).contacts?.[0]?.contact_id : null;
  if (!id) throw new Error(`constant contact already has the address but did not return the contact (${found.status})`);
  const added = await api('/activities/add_list_memberships', { source: { contact_ids: [id] }, list_ids: [list] });
  if (!added.ok) throw new Error(`constant contact would not add the existing contact to the list (${added.status})`);
}
