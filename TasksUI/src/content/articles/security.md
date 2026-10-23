# Security overview

TODO: expand and populate
NOTE: partially in backend/auth, consider linking or consolidating.

- Access and refresh Tokens HttpOnly cookies with Secure and SameSite=Lax
  - talk about why; Cross-Site Scripting (XSS) vulnerabilities etc
- CSRF
- rate limiting
- lockout
- password policy
- Security headers (nosniff, X-Frame-Options, Referrer-Policy)
- HSTS
- CORS
- Cloudflare Worker to make cookies first-party
  - Choice of free tier Azure components prevented proper SameSite=Strict
