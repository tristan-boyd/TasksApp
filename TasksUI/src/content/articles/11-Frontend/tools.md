# Tools in the UI

TODO: consider adding plugins in vite.config.ts and tsconfig

## Linting

Oxlint is currently set up to lint the UI code. It was picked over other more popular options (I've used eslint and Prettier in the past) largely due to the rapid speed, although I might replace it down the line with one of the others to allow auto-fixing on save. (TODO: Check)

## Routing

Routing is handled by React Router V8, which suplants the need for the addition of react-router-dom.

The router uses a basic navigation fallback component in the event of unhandled page error. There is a backlog task to replace this component with a more sophisiticated error page with better communication of problems and solutions to users.

The router implements protected routes requiring users to be logged in in order to access certain pages otherwise rerouting them to the login page.

## Azure SWA navigation fallback

The app configures a navigation fallback consumed by the Azure Static Web Apps service on deploy to reroute any requests to routes (such as /articles/ui/tools) to their correct page on refresh or direct load.

Note that locally the Vite dev server already handles this fallback and so deep links work in local development without this configuration

## Forms and data entry

This app implements basic text input components currently, serving to let users add data like project names and descriptions. There's a task in the backlog to add proper validation and fail states to better communicate to users when there are issues with their submissions.

The app has an unused react-hook-form package reference and an unused skeleton class EditTextForm which were set up early to be used for this purpose but I skipped it given the simplicity of the early data capturing pages to focus on other features, opting to instead add it at a later date.
