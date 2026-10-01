# Auth

## Overview

The app uses access and refresh tokens with HTTPONLY cookies to authorise API access from the UI. Authentication

## Technology

- API.NET Core Identity
- Long-life refresh tokens, short-life access tokens
- Access token cookies (with HttpOnly, Secure and SameSite=Lax)
- Cross-Site Request Forgery (CSRF) tokens when making data change requests
- ASP.NET Core RateLimiting

## Authorisation

This was an entirely new subject for me, so I took some turns before settling on my final approach. Initially I explored JWT bearer tokens before finding storage issues in the front end, and so I moved to store the tokens in cookies.

# Other issues

<em>TODO: populate</em>

- Chrome CORS issues
