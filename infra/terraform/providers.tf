terraform {
  required_providers {
    azurerm = {
      source  = "hashicorp/azurerm"
      version = "~> 5.0"
    }
  }
  backend "azurerm" {
    resource_group_name  = "rg-tasksapp-prod"
    storage_account_name = "tfstatestoragetboyd"
    container_name       = "tfstate"
    key                  = "prod.tfstate"
    use_azuread_auth     = true
  }
  required_version = ">= 1.11.0"
}

provider "azurerm" {
  features {}
}
