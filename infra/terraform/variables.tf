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
