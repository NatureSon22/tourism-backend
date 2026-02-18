# CSRF Configuration Guide

## ENV Variables

| Variable | Values | Purpose |
|---|---|---|
| `DISABLE_CSRF` | `true` / `false` | Disables CSRF validation entirely when `true` |
| `ALLOW_CROSS_SITE_CSRF` | `true` / `false` | Enables cross-site cookie mode (`sameSite=none`, `secure=true`) when `true` |
| `COOKIE_SECURE` | `true` / `false` | Forces `secure` flag on cookies when `true` |

## HTTP Scenarios (`http://`)

| Scenario | `DISABLE_CSRF` | `ALLOW_CROSS_SITE_CSRF` | Result |
|---|---|---|---|
| **Same-site** (same host, same port or proxy) | `false` | `false` | Works. Cookie uses `sameSite=lax`, `secure=false`. |
| **Cross-site** (different host or port on LAN) | `true` | `false` | Works. CSRF skipped entirely. |
| **Cross-site** (different host or port on LAN) | `false` | `true` | Broken. `sameSite=none` requires `secure=true`, but browsers reject secure cookies over HTTP. |
| **Cross-site** (different host or port on LAN) | `false` | `false` | Broken. `sameSite=lax` blocks cookies on cross-origin POST requests. |

## HTTPS Scenarios (`https://`)

| Scenario | `DISABLE_CSRF` | `ALLOW_CROSS_SITE_CSRF` | Result |
|---|---|---|---|
| **Same-site** (same host, same port or proxy) | `false` | `false` | Works. Cookie uses `sameSite=lax`, `secure=false` (set `COOKIE_SECURE=true` recommended). |
| **Cross-site** (different host or port) | `false` | `true` | Works. Cookie uses `sameSite=none`, `secure=true`. Frontend must use `credentials: 'include'`. |
| **Cross-site** (different host or port) | `false` | `false` | Broken. `sameSite=lax` still blocks cookies on cross-origin POST requests. |
| **Cross-site** (different host or port) | `true` | `false` | Works but not recommended. CSRF skipped entirely over HTTPS — unnecessary, use `ALLOW_CROSS_SITE_CSRF=true` instead. |

## Quick Reference

```
Local dev, same machine, using proxy     → DISABLE_CSRF=false, ALLOW_CROSS_SITE_CSRF=false
Local dev, LAN, HTTP                     → DISABLE_CSRF=true
Local dev, LAN, HTTPS (mkcert)           → DISABLE_CSRF=false, ALLOW_CROSS_SITE_CSRF=true, COOKIE_SECURE=true
Production (same domain, HTTPS)          → DISABLE_CSRF=false, ALLOW_CROSS_SITE_CSRF=false, CSRF_SECRET=<random-32-chars>
```

Login and other routes are still protected by their own authentication (credentials, JWT, etc.). CSRF protection is most critical in production where sessions and cookies are involved.
