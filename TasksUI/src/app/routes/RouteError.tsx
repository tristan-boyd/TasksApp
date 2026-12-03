import { isRouteErrorResponse, useRouteError } from "react-router";

export function RouteError() {
  const error = useRouteError();
  const message = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : error instanceof Error
      ? error.message
      : "Something went wrong.";

  return (
    // Todo: replace with custom error component
    <div role="alert">
      <h1>Something went wrong.</h1>
      <p>{message}</p>
    </div>
  );
}
