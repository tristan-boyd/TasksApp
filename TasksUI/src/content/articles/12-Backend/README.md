# API overview

The API is an ASP.NET Core Web API serving as the backend-for-frontent (BFF) to the UI. It's set up to contain business logic and database logic, as well as he security logic of the application. The API is connected to an Azure SQL Server database.

## Decisions

### Minimal vs controller-based APIS

This project has controller-based APIs. While a project of this size is the perfect candidate for minimal I elected to build it with controller-based APIs out of a combination of my own familiarity and the value in practice with them, and how commonplace they are in enterprise coding. However given how much better suited they are to this project and [Microsoft's guidance](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/apis?view=aspnetcore-10.0#minimal-apis---recommended-for-new-projects) to use them in new projects I have a task in my backlog to refactor the API to minimal at some point for the practice in it.

### Relational vs document databases

Relational was the clear choice for this project - the data needed (projects with tasks) is inherently relational, and relational is more closely aligned with ASP.NET Core Identity, even if it also supports Azure Cosmos DB out of the box.
