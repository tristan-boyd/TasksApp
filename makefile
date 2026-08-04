# Makefile commands for ease of development

apiDir = TasksApi/TasksApi/
slnDir = TasksApi/TasksApi.slnx
testDir = TasksApi/
uiDir = TasksUi/

run:
	dotnet run --project $(apiDir)
build:
	dotnet build --project $(apiDir)
clean:
	dotnet clean --project $(apiDir)
restore:
	dotnet restore --project $(apiDir)
watch:
	dotnet watch --project $(apiDir)
format:
	dotnet format $(slnDir) --verbosity d
formatcheck:
	dotnet format $(slnDir) --verify-no-changes --verbosity diagnostic
test:
	dotnet test $(testDir)
runui: 
	pnpm -C $(uiDir) run dev 
testui: 
	pnpm -C $(uiDir) test 