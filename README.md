# Project Title

A simple tasks/ project management application for practice.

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

```.NET required developemnt setup

# Install HTTPS dev certs
dotnet dev-certs https --trust --project TasksApi/TasksApi

# Add SigningKey to user-secrets
dotnet user-secrets init
dotnet user-secrets set "Jwt:SigningKey" "<a long, random string — at least 32 bytes>" --project TasksApi/TasksApi
dotnet user-secrets set "ConnectionStrings:DefaultConnection" "Data Source=app.db" --project TasksApi/TasksApi


# Note: an appropriate signingkey can be generated with
openssl rand -base64 32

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
