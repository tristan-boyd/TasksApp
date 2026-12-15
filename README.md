# Tasks App

A full-stack project management app with a React front end, an ASP.NET Core API and a SQL Server database, deployed to Azure with Terraform and GitHub Actions.

**Live:** [tristanboyd.dev](https://tristanboyd.dev) · **Design write-ups:** [articles](./TasksUI/src/content/articles/README.md) (also readable [in the app](https://tristanboyd.dev/articles))

The features are deliberately simple: users create projects and move tasks through statuses on a board. Most of the work is in the engineering around them, including authentication and security, cloud infrastructure as code, and an automated build, test and deploy pipeline.

## Highlights

- **Cookie-based JWT authentication.** Access and refresh tokens are stored in HttpOnly, Secure cookies, out of reach of JavaScript. Refresh tokens are hashed at rest and rotated on every use, and reusing an old one revokes all of that user's sessions.
- **CSRF protection** using ASP.NET antiforgery tokens, enforced by [middleware](./TasksApi/TasksApi/Infrastructure/Security/CsrfValidationMiddleware.cs) on every state-changing request.
- **Abuse protection:** per-IP rate limiting on the login and registration endpoints, account lockout, a password policy, and security headers (HSTS, `nosniff`, `X-Frame-Options`, `Referrer-Policy`).
- **Same-origin hosting on free tiers.** A [Cloudflare Worker](./infra/edge-proxy/src/index.js) serves the UI and the API from one domain, so the auth cookies are first-party even though the two are hosted separately.
- **Infrastructure as code.** All Azure resources are defined in [Terraform](./infra/terraform/), with remote state and secrets read from Key Vault at apply time.
- **Passwordless CI/CD.** [GitHub Actions](./.github/workflows/deploy.yml) signs in to Azure through OIDC federation, so no cloud credentials are stored. Pull requests get the Terraform plan posted as a comment, and applies run from the reviewed plan. Database migrations ship as EF Core bundles and run behind a temporary firewall rule that is always removed afterwards.
- **Handles serverless cold starts.** When Azure SQL is resuming from auto-pause, the API returns `503` with `Retry-After` instead of an opaque `500` ([handler](./TasksApi/TasksApi/Infrastructure/ErrorHandling/DatabaseWarmingUpExceptionHandler.cs)).

## Architecture

```mermaid
flowchart LR
    B[Browser] --> CF[Cloudflare Worker<br/>tristanboyd.dev]
    CF -- "/api/*" --> API[ASP.NET Core API<br/>Azure App Service]
    CF -- "everything else" --> UI[React SPA<br/>Azure Static Web Apps]
    API --> DB[(Azure SQL<br/>serverless)]
    API -- managed identity --> KV[Azure Key Vault]
    GH[GitHub Actions] -- OIDC --> AZ[Azure]
    GH -- Terraform --> AZ
```

## Tech stack

| Area               | Tools                                                                                     |
| ------------------ | ----------------------------------------------------------------------------------------- |
| **API**            | .NET 10, ASP.NET Core Web API, EF Core, ASP.NET Core Identity, JWT bearer auth            |
| **UI**             | React 19, TypeScript, Vite, TanStack Query, React Router, Tailwind CSS, shadcn/ui, oxlint |
| **Data**           | SQL Server (in Docker for local development, Azure SQL serverless in production)          |
| **Testing**        | xUnit, Moq, EF Core InMemory (API); Vitest, Testing Library, MSW (UI)                     |
| **Infrastructure** | Terraform (azurerm), Azure App Service, Static Web Apps, Key Vault, Cloudflare Workers    |
| **CI/CD**          | GitHub Actions with OIDC federation to Azure                                              |

## Repository layout

```
TasksApi/        ASP.NET Core API and xUnit test project
TasksUI/         React front end; design articles live in src/content/articles
infra/terraform  Azure infrastructure
infra/edge-proxy Cloudflare Worker that routes the domain to the UI or the API
infra/archive    Original Azure CLI scripts, kept to show the move to Terraform
makefile         Local development commands
```

## Running locally

**Prerequisites:** .NET 10 SDK, Node 24 with pnpm, Docker (running), OpenSSL. `make setup` installs NSS through Homebrew so Firefox trusts the local HTTPS certificate. Currently only for MacOS.

```sh
git clone https://github.com/tristan-boyd/TasksApp.git
cd TasksApp

# One-time setup: generates a database password and JWT signing key into
# .NET user-secrets, starts SQL Server in Docker, trusts dev HTTPS certificates,
# and installs UI dependencies.
make setup

# Apply database migrations (needs the dotnet-ef tool: dotnet tool install --global dotnet-ef)
dotnet ef database update --project TasksApi/TasksApi

# Then, in separate terminals:
make runapi   # API on https://localhost:7293 (Swagger UI at /swagger)
make runui    # Vite dev server
```

### Useful commands

| Command                                  | Does                                            |
| ---------------------------------------- | ----------------------------------------------- |
| `make testapi`                           | Run the API tests                               |
| `make testui`                            | Run the UI tests                                |
| `make formatapi` / `make formatapicheck` | Format the API code, or check its formatting    |
| `make auditui`                           | Audit UI dependencies for known vulnerabilities |
| `make lintui`                            | Lint the UI                                     |

## Deployment

Pushes to `main` trigger [deploy.yml](./.github/workflows/deploy.yml). It detects which areas changed and runs only the jobs that need to:

1. **Terraform:** `plan`, then `apply` from the saved plan file. On pull requests, the plan is posted as a comment instead.
2. **API:** build, test, build an EF Core migration bundle, run migrations against Azure SQL, then deploy to App Service.
3. **UI:** test, build, and deploy to Static Web Apps.

Pull requests run the build, test and plan steps without deploying anything.

To work with Terraform locally against the shared remote state:

```sh
printf "export ARM_USE_CLI=true" > infra/terraform/.envrc
terraform -chdir=infra/terraform plan
```

The edge proxy is deployed separately with `npx wrangler deploy` from `infra/edge-proxy`, then bound to the domain in the Cloudflare dashboard.

## Design write-ups

The [articles](./TasksUI/src/content/articles/README.md) explain the reasoning behind the main decisions:

- [Approach](./TasksUI/src/content/articles/approach.md): how the project was planned and built
- [Backend](./TasksUI/src/content/articles/12-Backend/README.md): [authentication](./TasksUI/src/content/articles/12-Backend/Auth.md) and [storage](./TasksUI/src/content/articles/12-Backend/Storage.md)
- [Frontend](./TasksUI/src/content/articles/11-Frontend/README.md): technology and data-fetching choices
- [Infrastructure](./TasksUI/src/content/articles/13-Infrastructure/README.md): Azure, Terraform, GitHub Actions and Cloudflare
- [Testing](./TasksUI/src/content/articles/testing.md) and [AI use](./TasksUI/src/content/articles/ai-use.md)

## Known limitations and next steps

This is an active personal project. These gaps are known:

- **Features:** app functionality is still limited, e.g. there is no delete option for projects or tasks.
- **Validation:** request validation is minimal. A validation layer and database column length limits are in the backlog, along with better error notification.
- **Testing:** test coverage is low for both the frontend and backend. Database tests are only currently unit-level against EF Core; integration tests against a real SQL Server, using `WebApplicationFactory`, are planned.
- **Observability:** structured logging and telemetry have not yet been implemented.
- **Least privilege:** the API connects to the database with the SQL admin login. Moving to a managed identity with a scoped database user is planned.

A more detailed write-up of known issues and future work can be found in the [roadmap](./TasksUI/src/content/articles/roadmap.md).

## Contact

Tristan Boyd · [GitHub](https://github.com/tristan-boyd)
