// Runs as the Vercel build (vercel.json buildCommand), for preview and
// production alike.
//
// 1. Production ships only approved pages, each as it was when it was approved.
//    live.json (written by scripts/landing.mjs approve) names them, and
//    approved/<page>/ holds the page as the client saw and approved it. A page
//    still at its staging link, or changed since it went live, is not shipped
//    by somebody else's approval.
// 2. The stylesheets and the script are linked with a fingerprint of their
//    content: phones cache them for a week, and without this a phone that saw
//    the page once kept the old layout for 7 days (Bally, 2026-11-12).
// 3. Every page says which build it is in, <meta name="nudge-env">: Vercel's
//    environment, 'production' for the live deploy and 'preview' for the
//    staging link. lp.js fires the client's tags only on 'production', so a
//    staging link never reaches their ad accounts (since 2026-11-17). Where
//    Nudge's counter is, and whose pages these are, come from nudge.json
//    (written by scripts/landing.mjs), so a page approved before the counter
//    existed reports to it too, without being changed.
import { readFileSync, writeFileSync, existsSync, readdirSync, rmSync, cpSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

const PUB = 'public';
const RESERVED = new Set(['assets', 'img', 'fonts', 'video']);
const pages = () => readdirSync(PUB).filter((d) => !RESERVED.has(d) && statSync(join(PUB, d)).isDirectory() && existsSync(join(PUB, d, 'index.html')));

if (process.env.VERCEL_ENV === 'production') {
  const live = existsSync('live.json') ? JSON.parse(readFileSync('live.json', 'utf8')).pages || [] : [];
  for (const p of pages()) {
    if (!live.includes(p)) { rmSync(join(PUB, p), { recursive: true, force: true }); continue; }
    if (existsSync(join('approved', p))) { rmSync(join(PUB, p), { recursive: true, force: true }); cpSync(join('approved', p), join(PUB, p), { recursive: true }); }
  }
  console.log('production pages:', pages().join(', ') || 'none');
}

const hash = (f) => createHash('sha1').update(readFileSync(join(PUB, f))).digest('hex').slice(0, 10);
const nudge = existsSync('nudge.json') ? JSON.parse(readFileSync('nudge.json', 'utf8')) : {};
const setMeta = (html, name, value) => {
  const tag = `<meta name="${name}" content="${String(value ?? '').replace(/[&"<>]/g, (c) => ({ '&': '&amp;', '"': '&quot;', '<': '&lt;', '>': '&gt;' }[c]))}">`;
  const rx = new RegExp(`<meta name="${name}" content="[^"]*">`);
  return rx.test(html) ? html.replace(rx, tag) : html.replace(/<head>/i, `<head>\n${tag}`);
};
const assets = ['/assets/lp.css', '/assets/brand.css', '/assets/lp.js'].filter((a) => existsSync(join(PUB, a)));
for (const p of pages()) {
  const file = join(PUB, p, 'index.html');
  let html = readFileSync(file, 'utf8');
  for (const a of [...assets, `/${p}/page.css`].filter((x) => existsSync(join(PUB, x)))) {
    html = html.replace(new RegExp(`${a.replace(/[./]/g, '\\$&')}(\\?v=[0-9a-f]+)?"`, 'g'), `${a}?v=${hash(a)}"`);
  }
  html = setMeta(html, 'nudge-env', process.env.VERCEL_ENV || '');
  if (nudge.collect && nudge.client) { html = setMeta(html, 'nudge-collect', nudge.collect); html = setMeta(html, 'nudge-client', nudge.client); }
  writeFileSync(file, html);
}
console.log('stamped', assets.map((a) => `${a}?v=${hash(a)}`).join(' '), `nudge-env=${process.env.VERCEL_ENV || '(unset)'}`);
