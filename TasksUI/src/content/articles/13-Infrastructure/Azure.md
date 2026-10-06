# Azure

## Approach

The main constraint worked within was keeping all services at the free tier (or near) of Azure, prioritising a lower upkeep cost while the app is developed.

## Services

- Web App/ App Service
- Static Web App
- SQL Server
- Key Vault
- Storage Account (for Terraform)

## Decisions

### Cold start

The cold start of the app was difficult to mitigate while remaining within the constraints of free tier services and minimal annual cost. Both the APIs Web App and the database have cold starts (~40 secs and ~10 secs respectively).

Given most of the options come at greater cost the choice to simply manage user expectation on first load was implemented with the custom message on the LoadingOverlay component.

In the future I might fork the API and convert it to AOT compilation and move it to an Azure Function as early exploration showed that a large part of the cold start load time appears to come from the JIT compilation, however given the time and changes this would require (including converting from MVC to Minimal APIs) and the number of problems that might arise - there are multiple parts of the app which are not guaranteed to work with AOT compilation - it's not high priority work.

TODO: look into; intermediate task to add ReadyToRun (PublishReadyToRun=true), to remove some JIT time without AOT's restrictions
