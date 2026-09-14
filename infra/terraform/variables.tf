variable "resource_group_name" {
  default = "rg-tasksapp-prod"
}
variable "location" {
  default = "australiaeast"
}
variable "swa_location" {
  default = "eastasia"
}
variable "sql_server_name" {
  default = "tboyd-sql-tasksapp-prod"
}
variable "sql_firewall_rule_name" {
  default = "AllowAzureServices"
}
variable "sql_db_name" {
  default = "sqldb-tasksapp"
}
variable "sql_admin_user" {
  default = "sqladmin"
}
variable "app_service_plan_name" {
  default = "asp-tasksapp-prod"
}
variable "web_app_name" {
  default = "tboyd-app-tasksapp-prod"
}
variable "key_vault_name" {
  default = "tboyd-kv-tasksapp-prod"
}
variable "swa_name" {
  default = "swa-tasksapp-prod"
}
variable "keyvault_sql_admin_password_name" {
  default = "Db--SaPassword"
}
# to be incremented if the KV secret is ever rotated
variable "keyvault_sql_admin_password_version" {
  default = 0
}
# The object (principal) ID of the github-actions-umi-terraform managed identity
# is fixed on purpose: using data.azurerm_client_config.current.object_id here
# ties the role assignment to whoever is currently running terraform, which
# flips between local users and CI and forces a destroy/recreate + 403 on the
# ephemeral key vault read. 
# This should be updated to only allow terraform to run via CI/CD but is kept 
# hardcoded for my personal ease of development.
variable "terraform_identity_principal_id" {
  default = "d105ae0c-d58c-44bf-a265-6d8b6a1a8c3a"
}
