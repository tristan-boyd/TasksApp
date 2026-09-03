# Makefile commands for ease of development

apiDir = TasksApi/TasksApi/
slnDir = TasksApi/TasksApi.slnx
testDir = TasksApi/
uiDir = TasksUi/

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
runui: 
	pnpm -C $(uiDir) run dev 
testui: 
	pnpm -C $(uiDir) test
auditui:
	pnpm -C $(uiDir) audit
auditfixui:
	pnpm -C $(uiDir) audit --fix=update