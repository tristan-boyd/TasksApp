resource "azurerm_key_vault" "keyvault" {
  resource_group_name        = azurerm_resource_group.rg.name
  name                       = var.key_vault_name
  location                   = var.location
  rbac_authorization_enabled = true
  tenant_id                  = data.azurerm_client_config.current.tenant_id
  sku_name                   = "standard"
}
resource "azurerm_role_assignment" "tf_kv_secrets_user" {
  scope                            = azurerm_key_vault.keyvault.id
  role_definition_name             = "Key Vault Secrets User"
  principal_id                     = data.azurerm_client_config.current.object_id
  skip_service_principal_aad_check = true
}
resource "azurerm_role_assignment" "kv_secrets_user_webapp" {
  scope                            = azurerm_key_vault.keyvault.id
  role_definition_name             = "Key Vault Secrets User"
  principal_id                     = azurerm_linux_web_app.webapp.identity[0].principal_id
  skip_service_principal_aad_check = true
}
