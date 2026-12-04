# Terraform

Terraform is the project's IaC tool for provisioning the Azure resources, and is mainly run from the CI/CD pipeline. There's one root module split into a file per component: `resourcegroup.tf`, `api.tf`, `storage.tf`, `keyvault.tf`, `and ui.tf`. Due to the small size of the app and no current plans for multiple environments there are no child modules or workspaces in this project.

## Development process

The app was originally deployed to Azure using .azcli scripts (preserved in `infra/archive`). I went through each component one by one, writing the resource configuration, importing the existing resource into state, and running `plan` until it showed no changes against the live services.

## Terraform state

The Terraform state is stored in Azure Blob Storage using the `azurerm` backend. It was originally kept locally, but it moved to the cloud once the GitHub Actions pipeline was added: each runner starts from a clean machine, so the state has to live somewhere that both CI and my local runs can reach. The backend also locks the state with a blob lease while a run is in progress, so a pipeline run and a local run can't modify it at the same time.

The backend authenticates with Entra ID (`use_azuread_auth = true`) rather than storage account access keys. My account and the Terraform pipeline identity are each granted the `Storage Blob Data Contributor` role on the storage account, so no keys need to be stored or rotated.

The storage account and container aren't managed by Terraform. Terraform needs the backend to exist before `terraform init` can run, so they were created with az CLI commands (preserved in `infra/archive`). This is one of the manual setup steps a fresh environment would need.

## Secret management

Terraform builds the API connection string without a password and passes the vault URI to the API as an app setting, and the app gets the secret at runtime through its managed identity.

Secrets needed by Terraform are kept in Azure Key Vault and accessed using RBAC giving Terraform read-only access to the vault. Secrets are read with `ephemeral` so they're never written to state or plan files. I create all secrets by hand, using the Secrets Officer role that Terraform assigns to my account.

The SQL admin password is read with an ephemeral `azurerm_key_vault_secret` block and passed to the write-only `administrator_login_password_wo` attribute. Because Terraform never stores the value, it can't tell when the value changes, so rotating the password means also bumping `keyvault_sql_admin_password_version` to trigger an update.

## Issues

The SWA deploy action records `repository_url` and `repository_branch` on the Static Web App each time it deploys, so every later plan showed drift and tried to clear them. Managing these fields in Terraform would mean also providing a GitHub token with access to the repo, and I don't use them, so I set `lifecycle.ignore_changes` on both. The action now owns those two fields and Terraform ignores them.

## Future

Cloudflare Worker changes are currently deployed manually. The Worker code could be deployed by a Wrangler step in the pipeline, and its routes and DNS could be managed with Terraform's Cloudflare provider.

There's an item on the roadmap to extend Terraform to be able to deploy the whole application to AWS, which was in part the reason Terraform was chosen.

Finally, the Terraform script will only work with some manual setup first, and there are currently no instructions or initial setup scripts to prepare the services and permissions required for it to run in a new environment.
