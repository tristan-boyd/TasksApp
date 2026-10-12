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

These run in the order:

- detect changes -> terraform plan -> apply

Then simultaneously both paths:

- API build/test -> migrate -> deploy
- UI test -> build/deploy.

## Organisation

Separate workflows were merged into one because `needs:` only works between jobs in the same workflow. This was implemented to allow the Terraform steps to be dependencies on all downstream steps when it runs.

Directory changes are tracked with [dorny/paths-filter](https://github.com/dorny/paths-filter) which allows each step to only run if there are relevent changes.

## Variables

All variables are stored together within the script as environment variables rather than as GitHub Variables for ease of access, and because there was no identified risk of exposure (these are all public-by-design identifiers or else related to already deeply protected components) and this is a private repo so there's no risk of forks accidentally duplicating the variables.

## Permissions

The workflow uses an OIDC login setup with Azure Managed Identities.

The workflow was built to avoid any secrets within the pipeline, instead keeping secrets in Azure Key Vault.
