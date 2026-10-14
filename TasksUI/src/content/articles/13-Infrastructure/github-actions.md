# GitHub Actions

The pipeline code is in the GHA script within .github/workflows.

## Build steps

- changes: detects what sections of the repo have changes
- terraform-plan: if there are terraform changes
  - this publishes the output to the GitHub pull request
- terraform-apply: depends on terraform-plan
- api-build: builds the API and runs all tests, publishing
  - builds and uploads EF Core Migrations bundle
- api-migrate: runs database migration
  - uses artifacts from api-build step
- api-deploy: deploys API to Azure Web App
  - uses artifacts from api-build step
- ui-test: runs all tests in the UI project
- ui-build-deploy: deploys the UI to Azure Static Web Apps

Terraform runs first when there are infra changes, then the API and UI paths run in parallel. On an open pull request only the checks run (plan, build and tests); anything that changes Azure only runs on a push to main or a merged PR.

```mermaid
---
config:
  elk:
    mergeEdges: true
---
flowchart TD
  T([push to main / pull request]) --> CH[changes<br/>paths-filter]

  CH --> |runs if infra/terraform/** changed <br> otherwise skips| TF
  subgraph TF[Terraform]
    PLAN[terraform-plan<br/>init, fmt -check,<br/>plan -detailed-exitcode]
    PLAN -.PR only.-> PRC[/plan posted as PR comment/]
    PLAN -->|plan has changes<br/>+ push or merged PR| APPLY[terraform-apply<br/>apply saved tfplan artifact]
  end

  TF -->|runs if TasksApi/** changed| API
  TF ---|runs if TasksUI/** changed| UI

  subgraph API[API]
    BUILD[api-build<br/>build, test,<br/>EF migration bundle, publish] -->|push or merged PR| MIG[api-migrate<br/>temp SQL firewall rule,<br/>run migration bundle]
    MIG --> DEP[api-deploy<br/>Azure Web App]
  end

  subgraph UI[UI]
    J@{ shape: junction }
    style J fill:none,stroke:none
    J -->|open PR| UIT[ui-test]
    J -->|push or merge| UIB[ui-build-deploy<br/>test, build, deploy to SWA]
  end

  classDef note fill:none,stroke-dasharray:4 4
```

## Organisation

Separate workflows were merged into one because `needs:` only works between jobs in the same workflow. This was implemented to allow the Terraform steps to be dependencies on all downstream steps when it runs.

Directory changes are tracked with [dorny/paths-filter](https://github.com/dorny/paths-filter) which allows each step to only run if there are relevent changes.

## Variables

All variables are stored together within the script as environment variables rather than as GitHub Variables for ease of access, and because there was no identified risk of exposure (these are all public-by-design identifiers or else related to already deeply protected components) and this is a private repo so there's no risk of forks accidentally duplicating the variables.

## Permissions

The workflow uses an OIDC login setup with Azure Managed Identities.

The workflow was built to avoid any secrets within the pipeline, instead keeping secrets in Azure Key Vault.
