# UI overview

The UI is a simple SPA built on React with Typescript, with Vite for build tools and React Router as a meta-framework. It provides both the interface for the project management system as well as a way to view this collection of articles.

## Warm on first load

As the API and database cold-start takes roughly a minute a simple call was added as soon as a user lands on the homepage to a readiness endpoint which will load the app and wake up the database. While not solving the cold start entirely it will reduce it considerably for any users no immediately logging in, for example who are reading through the homepage and articles first.
