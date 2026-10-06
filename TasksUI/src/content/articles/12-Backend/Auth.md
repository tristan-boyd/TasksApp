# Auth

## Overview

The app uses access and refresh tokens within HTTPONLY cookies to authorise API access from the UI.

## Technology

- ASP.NET Core Identity
- Long-life refresh tokens, short-life access tokens
- Access and refresh token cookies (with HttpOnly, Secure and SameSite=Lax)
- Cross-Site Request Forgery (CSRF) tokens for POST, PUT and DELETE requests
- ASP.NET Core RateLimiting

## Authentication

This was an entirely new subject for me, so I took some turns before settling on my final approach. Initially I explored JWT bearer tokens before finding storage issues in the front end, and so I moved to store the tokens in cookies.

The API provisions access tokens lasting 15 minutes and refresh tokens lasting 7 days. Refresh tokens are stored hashed as SHA-256, and are rotated each refresh request. If a revoked token used all active refresh tokens are revoked.

After five failed login attempts accounts are locked for 5 minutes.

The exposed endpoints Register, Login and Refresh, are all rate limited to 10 requests per minute per IP address.

## Auth scope

So far local email/ password have been added given the ease of out of the box implementation. OAuth via a provider such as Google is a task in the backlog but given the scope of this project it's something I'll add when I want direct experience rather than for any functionality it provides.

## Other issues

<em>TODO: populate</em>

- Chrome CORS issues
