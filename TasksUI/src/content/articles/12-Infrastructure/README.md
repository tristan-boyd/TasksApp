# Infrastructure overview

## Technology

The stack includes a UI running on an Azure Static Web App (SWA), the API running on an Azure Web App (within Azure App Service) and the database on an Azure SqlServer. The SWA and API are behind a Cloudflare domain with a Worker managing the route.

## Approach

The app was first manually deployed to Azure using AZCLI commands which were preserved in infra/archive/build-deploy-commands.

Terraform scripts covering each component were then written based off the AZCLI commands, and finally a CI/CD pipeline using GitHub Actions was added.

The Cloudflare Worker was linked to the domain, and was confirgured to enable the CORS cookies <em> TODO: add details</em>

## Decisions

### Why Azure?

Both AWS and Azure offer very similar services and packages for what the app needs however AWS looked to be slightly more costly (<em>TODO: add details - azure app service</em>) and while I've had experience with both technologies Azure was more rusty and so I chose it.

### Why Terraform?

TODO

### Why GitHub Actions?

TODO
