# Tasks app

What started as simple tasks/ project management application for practice has grown into a playground to deploy tools and practices to solve problems and make choices.

## Detailed reading

Discussion on the approach, technology and choices that went into this project can be found in the GitHub the articles [here](./TasksUI/src/content/articles/README.md) or viewed directly in the app [here](https://tristanboyd.dev/articles).

## 🚀 Features

An app for basic project management. Create projects, and within the projects create tasks which can be progressed along statuses.

This is fundamentally designed as a practice app to experiement with current technologies and explore current best practices.

Frontend built in React with Vite.
Backend built in ASP.NET following the BFF pattern.

## 🛠️ Tech Stack

- **Language**: .net8.0 / Typescript
- **Framework**: ASP.NET / React 19
- **Tools for UI**: Vite for React build tools, Oxlint for UI linting, Shadcn for components, React Hook Form (RHF) for form states, Zod for form validation,
- **Tools for API** Fluent Validation for controller validation
- **Database**: SQLite for development, TBD for cloud

## 📦 Installation

### Clone the repository

git clone https://github.com/tristan-boyd/TasksApp.git

### set up

```using the makefile
# requires docker running, dotnet >8.0
make setup

# then run the following in separate terminals
make runapi
make runui
```

#### OUTDATED, replaced by makefile

```Manual setup
## Install HTTPS dev certs
# dotnet dev-certs https --trust --project TasksApi/TasksApi

## Set up local user-secrets
# dotnet user-secrets init

## Add database key to user-secrets
# dotnet user-secrets set "Db:SaPassword" "<your dev db password>" --project TasksApi/TasksApi

## Setup a SqlServer docker container
# docker run -e "ACCEPT_EULA=Y" -e "MSSQL_SA_PASSWORD=<your dev db password>" -p 1433:1433 --name sql_server -d mcr.microsoft.com/mssql/server:2022-latest

## Add SigningKey to user-secrets
# dotnet user-secrets set "Jwt:SigningKey" "<a long, random string — at least 32 bytes>" --project TasksApi/TasksApi

## Note: an appropriate signingkey can be generated with
# openssl rand -base64 32
```

## 💻 Usage

### MakeFile from root directory

```
# run API server
make run
# run API tests
make test
# run UI
make runui
# run UI tests
make testui
```

### Directly with .NET

```.NET
# Start the API server from TasksApi/TasksApi/
dotnet run
```

### Direclty with React

```React
# Start the UI from TasksUi/
pnpm run dev
```

### Terraform

```
# create a local envrc to use local credentials accessing backend
printf "export ARM_USE_CLI=true" > /infra/terraform/.envrc

# run any commands with directory, e.g.
terraform -chdir=infra/terraform plan
```

### Edge proxy on Cloudflare

```
cd infra/edge-proxy
npx wrangler login
npx wrangler deploy

# Finally, manually bind worker to domain via Cloudflare UI.
# Ensure TasksApi/TasksApi/appsettings.json AllowedOrigins matches the domain.
```

## Todo (unsorted)

- ALL: on error return BFF returns error code, UI looks up error message and shows
- API: Add update to task post to handle duplicate key
- ALL: Add Test coverage
- ALL: logging
- API: exception handling + propagation

## Todo to check

- Main proj doesn't need xunit ref does it?

## 📬 Contact

Tristan Boyd

Project Link: [https://github.com/tristan-boyd/TasksApp](https://github.com/tristan-boyd/TasksApp)
