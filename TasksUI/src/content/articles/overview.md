# App overview

## System diagram

TODO: create a diagram with the following components
browser → Cloudflare Worker → Static Web App (UI) or App Service (API) → Azure SQL, with Key Vault. Consider CI/CD too...

## Life of a request

TODO: check and expand the following

- Creating a task in the UI
- Request goes through the Cloudflare Worker routing to the API
- The API checks security
  - CORS
  - CSRF check
  - TaskController
    - Cookie auth check
    - User ID validation
  - TaskService
  - EF Core
  - Response returned via TaskService -> taskController -> via worker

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

TODO: populate other differences. HTTPS dev certs, secrets... Also look up what else was needed to get both environments working i.e. CORS

- local development
  - Uses database hosted on SQL Server instance running in a Docker container
  - Secrets stored locally using the .NET built in secret manager tool
- production: Azure components
  - Uses database hosted on Azure SQL Server
  - Secrets stored in Azure Key Vault
