# Makefile commands for ease of development

apiDir = TasksApi/TasksApi/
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
test:
	dotnet test $(testDir)
runui: 
	pnpm -C $(uiDir) run dev 
testui: 
	pnpm -C $(uiDir) test 