# Cloudflare

The app domain is managed through Cloudflare and an edge-proxy worker was set up to manage routing and act as a reverse proxy.

## Third party cookies

An issue faced in deployment was that while the auth cookies when set to `SameSite = None` worked on Firefox browser they failed on Chrome, resulting in an 401 Unauthorised response from the API to the UI. This was found to be due to the UI and API being on different domains making the cookies 3rd party in the browser; the way the two browsers handle 3rd party cookies varies with Firefox's cookie protection only blocking known tracker cookies (and so accepted the APIs cookies) but Chrome blocking all 3rd party cookies by default.

Two requirements shaped this decision. Keeping the project within the Azure free tier ruled out paid services such as Azure Front Door, while security ruled out moving the auth token out of HttpOnly cookies and into JavaScript (sent as an Authorization header), because a token that scripts can read could be stolen by an XSS attack.

The solution picked to stay within these requirements was to utilise a Cloudflare Worker to set up a reverse proxy (specifically an edge proxy) so that the cookies could be set to `SameSite = Lax`.

```mermaid
flowchart TD
  subgraph BEFORE[Before: UI and API on different sites]
    direction LR
    B1[Browser<br/>page from<br/>*.azurestaticapps.net] --x|API call + cookie, SameSite=None<br/>third-party cookie:<br/>Chrome blocks it → 401| API1[App Service API<br/>*.azurewebsites.net]
  end

  subgraph AFTER[After: one site via the Worker]
    direction LR
    B2[Browser<br/>page from<br/>custom domain] -->|all requests + cookie, SameSite=Lax<br/>first-party cookie:<br/>sent by every browser| CF[Cloudflare Worker<br/>custom domain]
    CF -->|/api/*| API2[App Service API]
    CF -->|everything else| SWA2[Static Web App UI]
  end

  BEFORE ~~~ AFTER
```

The worker was set up using the scripts in infra/edge-proxy, deployed via the [Cloudflare Wrangeler](https://developers.cloudflare.com/workers/wrangler/) CLI tool.
