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

## Organisation

Separate workflows were merged into one because `needs:` only works between jobs in the same workflow. This was implemented to allow the Terraform steps to be dependencies on all downstream steps when it runs.

Directory changes are tracked with [dorny/paths-filter](https://github.com/dorny/paths-filter) which allows each step to only run if there are relevent changes.

## Permissions

TODO: populate

- secrets stored in KV
- Accessed
