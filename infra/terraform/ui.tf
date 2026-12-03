resource "azurerm_static_web_app" "swa" {
  name                = var.swa_name
  resource_group_name = azurerm_resource_group.rg.name
  location            = var.swa_location
  sku_tier            = "Free"

  # set by the static-web-apps-deploy action on each deploy; not managed here
  lifecycle {
    ignore_changes = [repository_url, repository_branch]
  }
}
