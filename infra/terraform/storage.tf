ephemeral "azurerm_key_vault_secret" "sql_admin_password" {
  key_vault_id = azurerm_key_vault.keyvault.id
  name         = var.keyvault_sql_admin_password_name
  depends_on   = [azurerm_role_assignment.tf_kv_secrets_user]
}

resource "azurerm_mssql_server" "sqlserver" {
  resource_group_name                     = azurerm_resource_group.rg.name
  name                                    = var.sql_server_name
  location                                = var.location
  version                                 = "12.0"
  administrator_login                     = var.sql_admin_user
  administrator_login_password_wo         = ephemeral.azurerm_key_vault_secret.sql_admin_password.value
  administrator_login_password_wo_version = var.keyvault_sql_admin_password_version
}

resource "azurerm_mssql_firewall_rule" "sqlserver_firewall_rule" {
  name             = var.sql_firewall_rule_name
  server_id        = azurerm_mssql_server.sqlserver.id
  start_ip_address = "0.0.0.0"
  end_ip_address   = "0.0.0.0"
}

resource "azurerm_mssql_database" "db" {
  name                 = var.sql_db_name
  server_id            = azurerm_mssql_server.sqlserver.id
  storage_account_type = "Local"
}
