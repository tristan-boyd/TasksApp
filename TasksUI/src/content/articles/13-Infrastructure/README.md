# Infrastructure overview

## CI/CD

```mermaid
flowchart LR
  GIT([PR / merge to main]) --> GHA

  subgraph GHA[GitHub Actions]
    TF[Terraform<br/>plan & apply] --> DEP[Build, test<br/>& deploy]
  end

  TF -->|builds infrastructure| AZ[Azure]
  DEP -->|deploys UI & API| AZ
```

## Technology

The stack includes a UI running on an Azure Static Web App (SWA), the API running on an Azure Web App (within Azure App Service) and the database hosted on Azure Sql Server. The SWA and API are behind a Cloudflare domain with a Worker managing the route.

## Approach

The app was first manually deployed to Azure using AZCLI commands which were preserved in infra/archive/build-deploy-commands.

Terraform scripts covering each component were then written based off the AZCLI commands, and finally a CI/CD pipeline using GitHub Actions was added.

The Cloudflare Worker was linked to my domain and configured to prevent cross-origin issues.

## Decisions

### Why Azure?

Both AWS and Azure offer very similar services and packages for what the app needs however AWS looked to be slightly more costly (<em>TODO: add details - azure app service</em>) and while I've had experience with both technologies Azure was more rusty and so I chose it.

### Why Terraform?

Terraform was largely picked over the more obvious Bicep for my personal experience; I've used ARM templates before so this provided an opportunity to test the platform agnostic IAC tool.

Additionally there's a task in the backlog to convert the project to run on AWS which would allow me to take full advantage of Terraform.

### Why GitHub Actions?

GitHub Actions was picked for its popularity and for its portability, so the pipeline can carry over if the app is later deployed to other platforms such as AWS.

### Why Cloudflare?

Cloudflare solves two problems: it provides domain management, and it lets the UI and API be served from a single origin. An edge-proxy Worker handles every request to the domain and forwards it to the API (paths starting `/api/`) or to the Static Web App (everything else). Because the browser only talks to one site, the auth cookies are first-party and the UI's API calls are no longer cross-origin.
