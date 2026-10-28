# Security check: caymar-services (staging)

Ran 2026-10-28T13:08:55Z against https://caymar-services-staging.vercel.app. 1 finding(s) fail the check.

| Severity | What | Where | Fix |
|---|---|---|---|
| high | 7 production dependencies have a known high or critical vulnerability: @astrojs/vercel (high), @vercel/routing-utils (high), astro (critical), path-to-regexp (high), sharp (high), zod (high), zod-to-ts (high), and this site has server routes that run them | site/package-lock.json | npm audit fix in site/ within the same majors, commit the lockfile (back to build) |

## Headers the live site sends

- `strict-transport-security: max-age=63072000; includeSubDomains; preload`
- `x-content-type-options: nosniff`
- `x-frame-options: SAMEORIGIN`
- `referrer-policy: strict-origin-when-cross-origin`
- `permissions-policy: camera=(), microphone=(), geolocation=()`
- `content-security-policy: frame-ancestors 'self'; base-uri 'self'; object-src 'none'; upgrade-insecure-requests`
- `x-robots-tag: noindex, nofollow`
- `server: Vercel`
