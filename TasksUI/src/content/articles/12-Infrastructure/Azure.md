# Azure

## Approach

The main constraint worked within was keeping all services to the free tier of Azure, with lowest possible upkeep cost while the app is in development.

## Services

- Web App/ App Service
- Static Web App
- SQL Server
- Key Vault
- Storage Account (for Terraform)
- Providers (for GHA)
  <em>TODO: double check list</em>

## Problems and solutions

### Cold start

The cold start of the app was difficult to mitigate while remain within the constraints of free tier services and minimal annual cost. Both the APIs Web App and the SQL Server have cold starts (~40 secs and ~10 secs respectively).

Given most of the options come at greater cost the choice to simply manage user expectation on first load was implemented with the custom message on the LoadingOverlay component.

In the future I might fork the API and convert it to AOT compilation and move it to an Azure Function as the majority of the cold start comes from the JIT compilation, however given the time this would require and the number of problems that might arise - there are multiple parts of the app which are not guarenteed to work with AOT compilation - it's not high priority work.
