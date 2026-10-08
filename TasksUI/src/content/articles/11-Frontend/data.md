# Data fetching

The UI has logic to request and cache data, to manage the security and auth of the backend, and transform data as needed.

## TanStack Query

The UI uses TanStack Query to request and cache data from the API. Requests are follow the TanStack patterns (Todo: check) including splitting requests via query and mutation hooks and cache invalidation. There are query-key factiories to ensure consistent caching across various calls.

## Auth

TODO: add details on AuthProvider/useAuth

## Session restore

TODO: add section on session restore on page load via /Auth/refresh

## Custom loading overlay

As a simple, easy way to manage cold starts I opted to add a simple message on load. This is a custom spinner and message on an overlay styled component, with the message describing that cold starts can take up to a minute. To prevent it flashing up on short loads it's set to only display if the load takes more than 0.5 seconds.
