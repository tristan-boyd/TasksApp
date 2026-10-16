# Auth

## Overview

The app uses access and refresh tokens within HTTPONLY cookies to authorise API access from the UI.

## Technology

- ASP.NET Core Identity
- Long-life refresh tokens, short-life access tokens
- Access and refresh token cookies (with HttpOnly, Secure and SameSite=Lax)
- Cross-Site Request Forgery (CSRF) tokens for POST, PUT and DELETE requests
- ASP.NET Core RateLimiting

## HTTPS

Requests made to the API enforce HTTPS implicitly through `UseHttpsRedirection()`, and the auth cookies `SameSite = Lax` configuration. Explicit enforcement is also provided through the `https_only` configuration of the Azure Web App in Terraform.

Within the program setup currently the `UseHttpsRedirection()` method come after `UseCors()`, which could be inverted to add additional enforcement of HTTPS but at the trade-off of various issues being obfuscated behind CORS errors, so this has been left as is.

There's also the possibility to tighten this further at the infra layer within in the Cloudflare Worker however given the multiple layers of enforcement that already exist this isn't a priority.

## Authentication

This was an entirely new subject for me, so I took some turns before settling on my final approach. Initially I explored JWT bearer tokens before finding storage issues in the front end, and so I moved to store the tokens in cookies.

The API provisions access tokens lasting 15 minutes and refresh tokens lasting 7 days. Refresh tokens are stored hashed as SHA-256, and are rotated each refresh request. If a revoked token used all active refresh tokens are revoked.

```mermaid
sequenceDiagram
  participant UI as Browser (UI)
  participant API
  participant DB as Azure SQL<br/>(RefreshTokens)

  Note over UI,DB: 1. Login
  UI->>API: POST /auth/login (email, password)
  Note right of API: check password<br/>(5 failures → 5 min lockout)
  API->>DB: store SHA-256 hash of new refresh token
  API-->>UI: cookies: access-token (JWT, 15 min)<br/>+ refresh-token (7 days), CSRF token

  Note over UI,DB: 2. Normal use
  UI->>API: API requests with access-token cookie
  API-->>UI: 200

  Note over UI,DB: 3. Access token expires → refresh rotates
  UI->>API: API request
  API-->>UI: 401
  UI->>API: POST /auth/refresh (refresh-token cookie)
  API->>DB: look up token hash
  DB-->>API: active
  API->>DB: revoke old token, store new one
  API-->>UI: new access-token + refresh-token cookies
  UI->>API: retry original request
  API-->>UI: 200

  Note over UI,DB: 4. Reuse of a revoked refresh token (e.g. stolen)
  UI->>API: POST /auth/refresh (old, already rotated token)
  API->>DB: look up token hash
  DB-->>API: revoked
  API->>DB: revoke ALL active refresh tokens for user
  API-->>UI: 401 → user must log in again
```

After five failed login attempts accounts are locked for 5 minutes.

The exposed endpoints Register, Login and Refresh, are all rate limited to 10 requests per minute per IP address.

## Auth scope

So far local email/ password have been added given the ease of out of the box implementation. OAuth via a provider such as Google is a task in the backlog but given the scope of this project it's something I'll add when I want direct experience rather than for any functionality it provides.

## Other issues

<em>TODO: populate</em>

- Chrome CORS issues
