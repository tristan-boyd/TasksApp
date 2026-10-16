# Data storage

The project uses an Azure SQL Server database for both project/ task data and identity data.

## Problem and decisions

### Storage type

Originally when this project was first getting set up it used Sqlite as a quick-and-easy solution to build and validate the key features locally. Later when setting up the project on Azure this was no longer an appropriate solution and so the database was moved over to Azure SQL Server, with a dev instance of SQL Server 2022 running in a Docker container.

### Cloud migrations

One of the problems to be solved when developing CI/CD was how to run migrations in the cloud database. A step was added to the GitHub Actions pipeline to run the migration when there are any changes within the API directory.

There is a task in the backlog to optimise it to only run when there are changes within the Migrations folder however this would complicate rerunning in case there are issues and given the scale of this project that optimisation is currently low priority.

### Enum storage

Enums are stored as strings given the scope of this project; increased readability and safety in the unlikely event the enums are updated in a way that shifts or reorders them was preferred over the decreased storage size and very minor speed increase of storing the enums as integers.

## Cascade delete

Any foreign key constraints within the database relationships, including `TaskItem` to `ProjectId`, `Project` to `UserId` and `RefreshTokenEntity` to `UserId`, are configured within the DbContext so that if a parent is deleted all constrained records will also be deleted via cascade.
