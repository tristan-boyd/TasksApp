resource "azurerm_service_plan" "appservice" {
  resource_group_name = azurerm_resource_group.rg.name
  name                = var.app_service_plan_name
  location            = azurerm_resource_group.rg.location
  sku_name            = "F1"
  os_type             = "Linux"
}

resource "azurerm_linux_web_app" "webapp" {
  resource_group_name                            = azurerm_resource_group.rg.name
  location                                       = var.location
  name                                           = var.web_app_name
  service_plan_id                                = azurerm_service_plan.appservice.id
  webdeploy_publish_basic_authentication_enabled = false
  ftp_publish_basic_authentication_enabled       = false
  https_only                                     = true

  site_config {
    always_on = false
    application_stack {
      dotnet_version = "10.0"
    }
  }
  identity {
    type = "SystemAssigned"
  }
  app_settings = {
    KeyVault__Uri                        = azurerm_key_vault.keyvault.vault_uri
    ConnectionStrings__DefaultConnection = "Server=tcp:${azurerm_mssql_server.sqlserver.fully_qualified_domain_name},1433;Database=${azurerm_mssql_database.db.name};User ID=${azurerm_mssql_server.sqlserver.administrator_login};Encrypt=true;"
  }
  logs {
    detailed_error_messages = false
    failed_request_tracing  = false

    application_logs {
      file_system_level = "Error"
    }

    http_logs {
      file_system {
        retention_in_days = 3
        retention_in_mb   = 100
      }
    }
  }
}


