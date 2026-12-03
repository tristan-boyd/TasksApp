resource "azurerm_key_vault" "keyvault" {
  resource_group_name        = azurerm_resource_group.rg.name
  name                       = var.key_vault_name
  location                   = var.location
  rbac_authorization_enabled = true
  tenant_id                  = data.azurerm_client_config.current.tenant_id
  sku_name                   = "standard"
}
resource "azurerm_role_assignment" "tf_kv_secrets_user" {
  scope                = azurerm_key_vault.keyvault.id
  role_definition_name = "Key Vault Secrets User"
  principal_id         = var.terraform_identity_principal_id
}
# Lets the admin set secrets (Db--SaPassword, Jwt--SigningKey) manually
resource "azurerm_role_assignment" "kv_secrets_officer_admin" {
  scope                = azurerm_key_vault.keyvault.id
  role_definition_name = "Key Vault Secrets Officer"
  principal_id         = var.admin_object_id
  principal_type       = "User"
}
# Adopts the assignment originally created by the archived az cli script.
# Only used when setting up resources for the first time. 
import {
  to = azurerm_role_assignment.kv_secrets_officer_admin
  id = "${azurerm_key_vault.keyvault.id}/providers/Microsoft.Authorization/roleAssignments/d4156a46-a10f-4741-baca-54064f9fe327"
}
resource "azurerm_role_assignment" "kv_secrets_user_webapp" {
  scope                            = azurerm_key_vault.keyvault.id
  role_definition_name             = "Key Vault Secrets User"
  principal_id                     = azurerm_linux_web_app.webapp.identity[0].principal_id
  skip_service_principal_aad_check = true
}
