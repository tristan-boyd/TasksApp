variable "resource_group_name" {
  type        = string
  description = "Resource group holding all TasksApp resources."
  default     = "rg-tasksapp-prod"
}
variable "location" {
  type        = string
  description = "Azure region for most resources."
  default     = "australiaeast"
}
variable "swa_location" {
  type        = string
  description = "Azure region for the Static Web App (limited region availability)."
  default     = "eastasia"
}
variable "sql_server_name" {
  type        = string
  description = "Name of the Azure SQL logical server."
  default     = "tboyd-sql-tasksapp-prod"
}
variable "sql_firewall_rule_name" {
  type        = string
  description = "Name of the SQL firewall rule allowing Azure services."
  default     = "AllowAzureServices"
}
variable "sql_db_name" {
  type        = string
  description = "Name of the Azure SQL database."
  default     = "sqldb-tasksapp"
}
variable "sql_admin_user" {
  type        = string
  description = "SQL server administrator login name."
  default     = "sqladmin"
}
variable "app_service_plan_name" {
  type        = string
  description = "Name of the App Service plan hosting the API."
  default     = "asp-tasksapp-prod"
}
variable "web_app_name" {
  type        = string
  description = "Name of the Linux web app running the API."
  default     = "tboyd-app-tasksapp-prod"
}
variable "key_vault_name" {
  type        = string
  description = "Name of the Key Vault holding application secrets."
  default     = "tboyd-kv-tasksapp-prod"
}
variable "swa_name" {
  type        = string
  description = "Name of the Static Web App hosting the UI."
  default     = "swa-tasksapp-prod"
}
variable "keyvault_sql_admin_password_name" {
  type        = string
  description = "Key Vault secret name holding the SQL admin password."
  default     = "Db--SaPassword"
}
# to be incremented if the KV secret is ever rotated
variable "keyvault_sql_admin_password_version" {
  type        = number
  description = "Write-only version for the SQL admin password; increment on rotation."
  default     = 0
}
# The object (principal) ID of the github-actions-umi-terraform managed identity
# is fixed on purpose: using data.azurerm_client_config.current.object_id here
# ties the role assignment to whoever is currently running terraform, which
# flips between local users and CI and forces a destroy/recreate + 403 on the
# ephemeral key vault read.
# This should be updated to only allow terraform to run via CI/CD but is kept
# hardcoded for my personal ease of development.
variable "terraform_identity_principal_id" {
  type        = string
  description = "Object ID of the github-actions-umi-terraform managed identity."
  default     = "d105ae0c-d58c-44bf-a265-6d8b6a1a8c3a"
}
# Entra object ID of the human admin who manages Key Vault secrets
# (az ad signed-in-user show --query id -o tsv). Fixed for the same reason as
# above: client_config.current.object_id would be the CI identity in GHA.
variable "admin_object_id" {
  type        = string
  description = "Entra object ID of the human admin granted Key Vault Secrets Officer."
  default     = "dc9cfd05-238f-4631-b6c0-2fab9d8ec02b"
}
