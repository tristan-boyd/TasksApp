ephemeral "azurerm_key_vault_secret" "sql_admin_password" {
  key_vault_id = azurerm_key_vault.keyvault.id
  name         = var.keyvault_sql_admin_password_name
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
