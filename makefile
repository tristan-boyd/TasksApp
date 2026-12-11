# Makefile commands for ease of development
# ==============================================================================
# VARIABLES & CONFIGURATION
# ==============================================================================

apiDir = TasksApi/TasksApi/
slnDir = TasksApi/TasksApi.slnx
testDir = TasksApi/
uiDir = TasksUI/

# ==============================================================================
# SETUP 
# ==============================================================================

setup: restoreapi setupdb setupjwt setupnss setupgithooks
	dotnet dev-certs https --trust
	pnpm -C $(uiDir) install

# ==============================================================================
# API COMMANDS 
# ==============================================================================

runapi:
	dotnet run --project $(apiDir) --launch-profile https
buildapi:
	dotnet build $(apiDir)
cleanapi:
	dotnet clean $(apiDir)
restoreapi:
	dotnet restore $(apiDir)
watchapi:
	dotnet watch --project $(apiDir)
formatapi:
	dotnet format $(slnDir) --verbosity d
formatapicheck:
	dotnet format $(slnDir) --verify-no-changes --verbosity diagnostic
testapi:
	dotnet test $(testDir)

# ==============================================================================
# UI COMMANDS 
# ==============================================================================

runui: 
	pnpm -C $(uiDir) run dev 
testui: 
	pnpm -C $(uiDir) typecheck
	pnpm -C $(uiDir) test --run
auditui:
	pnpm -C $(uiDir) audit
auditfixui:
	pnpm -C $(uiDir) audit --fix=update
lintui: 
	pnpm -C $(uiDir) lint

# ==============================================================================
# SETUP METHODS
# ==============================================================================
# used when "make setup" run

# initialise user secrets locally
usersecrets:
	dotnet user-secrets init --project $(apiDir)

# set up sqlserver in docker
setupdb: usersecrets
	@DB_PASSWORD=$$(openssl rand -base64 16); \
	dotnet user-secrets set "Db:SaPassword" "$$DB_PASSWORD" --project $(apiDir); \
	docker rm -f sql_server >/dev/null 2>&1 || true; \
	docker run -e "ACCEPT_EULA=Y" -e "MSSQL_SA_PASSWORD=$$DB_PASSWORD" -p 1433:1433 --name sql_server -d mcr.microsoft.com/mssql/server:2022-latest

# create jwt signing key secret
setupjwt: usersecrets
	dotnet user-secrets set "Jwt:SigningKey" "$$(openssl rand -base64 32)" --project $(apiDir)

# install Network Security Services - needed for the dev UI cert on Firefox
setupnss:
	brew install nss

setupgithooks:
	chmod +x .githooks/pre-commit
	git config core.hooksPath .githooks