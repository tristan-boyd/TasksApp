# App overview

## System diagram

```mermaid
flowchart LR
  subgraph Runtime
    B[Browser] --> CF[Cloudflare Worker]
    CF -->|all other <br> paths| SWA[Static Web App<br/>UI]
    CF -->|/Auth <br> /Projects <br> /Tasks| API[App Service<br/>API]
    API --> SQL[(Azure SQL)]
    API -.secrets.-> KV[Key Vault]
  end
```

## Life of a request - adding a project task

The following summarises the flow of a happy path request where a user in the Project page creates a new task.

```mermaid
sequenceDiagram
  participant UI as Browser (UI)
  participant CF as Cloudflare Worker
  participant MW as API middleware
  participant C as TasksController
  participant S as TaskService
  participant DB as Azure SQL

  UI->>CF: POST /tasks + cookies, X-CSRF-TOKEN
  CF->>MW: forward (API prefix match)
  Note over MW: HSTS, CORS, JWT auth,<br/>authorisation, CSRF
  MW->>C: AddTask
  Note over C: validate model,<br/>user ID from JWT, load project
  C->>S: AddTaskAsync
  S->>DB: INSERT TaskItem (EF Core)
  DB-->>S: saved
  S-->>C: TaskItem
  C-->>CF: 200 TaskItem JSON
  CF-->>UI: response
  Note over UI: parse dates,<br/>update React Query cache
```

- User submits the Create Task form in UI
  - UI Adds `X-CSRF-TOKEN` header
  - Browser sends request along with `access-token` and `csrf-token` cookies
- Cloudflare Worker captures requst
  - matches the `/tasks` route and forwards to App Service
- API middleware receives
  - Check forwarded headers and HSTS
  - CORS check (same origin via the Worker)
  - Authentication of JWT in `access-token`
  - Authorisation of user access
  - CSRF validation of cookie
- API TasksController.AddTask receives request
  - Model validated
  - User ID read from JWT claims
  - Get Project object via User ID and given Project ID
- API TaskService.AddTaskAsync
  - builds the TaskItem
  - EF Core inserts into Azure SQL
- Response with 200 and built TaskItem json
- UI receives response
  - Parses dates
  - Updates React Query cache

## Repo layout

- TasksUI
- TasksApi: holds the solution file and both the API and Test directories
  - TasksApi: API directory
  - TasksApi.Tests: API tests
- infra/terraform: Terraform configurations
- infra/edge-proxy: Configuration for Cloudflare Edge Proxy Worker
- infra/archive: .azcli scripts used to originally setup the Azure components. Replaced by the Terraform configurations
- .github: GitHub Action workflows
- root level: Repo readme, .gitignore file and makefile configuration

## Environments

- Local development
  - Uses database hosted on SQL Server instance running in a Docker container
  - Secrets stored locally using the .NET built in secret manager tool
  - Runs in HTTPS using the `vite-plugin-mkcert` tool in combination with [NSS](https://formulae.brew.sh/formula/nss) to enable development on Firefox
  - very relaxed password and lockout rules
- Production: Azure components
  - Uses database hosted on Azure SQL Server
  - HTTPS is handled through a range of tools outlined in the API/Auth article (TODO: link)
  - Secrets stored in Azure Key Vault
  - strict password and lockout rules
