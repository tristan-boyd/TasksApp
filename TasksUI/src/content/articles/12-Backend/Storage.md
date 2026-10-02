# Data storage

The project uses an Azure SQL Server database for both project/ task data and identity data.

## Problem and decisions

### Storage type

Originally when this project was first getting set up it used Sqlite as a quick-and-easy solution to build and validate the key features locally. Later when setting up the project on Azure this was no longer an appropriate solution and so database was moved over to Azure SQL Server, with a dev instance running in container via Docker.

### Cloud migrations

One of the problems to be solved when developing CI/CD was how to run migrations in the cloud database. A step was added to the GitHub Actions pipeline to run the migration when any changes were recorded. Given the low importance of build times it's currently set to run whenever the API is updated at all, although this could be optimised with an extra check against the Migrations folder; given the scale of this project that optimisation is currently very low priority.

### Enum storage

Enums are stored as strings given the scope of this project; increased readability and safety in the unlikely event the enums are updated in a way that reorders them was preferred over the decreased storage size and very minor speed increase of storing the enums as ints.
