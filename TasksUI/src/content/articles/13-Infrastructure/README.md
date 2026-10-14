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

The Cloudflare Worker was linked to the domain, and was configured to enable the CORS cookies <em> TODO: add details</em>

## Decisions

### Why Azure?

Both AWS and Azure offer very similar services and packages for what the app needs however AWS looked to be slightly more costly (<em>TODO: add details - azure app service</em>) and while I've had experience with both technologies Azure was more rusty and so I chose it.

### Why Terraform?

Terraform was largely picked over the more obvious Bicep for my personal experience; I've used ARM templates before so this provided an opportunity to test the platform agnostic IAC tool.

Additionally there's a task in the backlog to convert the project to run on AWS which will allow me to take full advantage of Terraform.

### Why GitHub Actions?

GitHub Actions was picked for its popularity, fit for my project scope and to remain flexible between cloud platforms.
