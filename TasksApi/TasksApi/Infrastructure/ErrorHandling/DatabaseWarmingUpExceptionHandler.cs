using Microsoft.AspNetCore.Diagnostics;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore.Storage;

namespace TasksApi.Infrastructure.ErrorHandling;

// EF's retry policy (Program.cs) throws this once it gives up, which on our serverless SQL
// tier usually means the database is still resuming from auto-pause rather than a real fault.
// Surface that as a retryable 503 instead of an opaque 500 so the frontend can back off and retry.
public class DatabaseWarmingUpExceptionHandler(ILogger<DatabaseWarmingUpExceptionHandler> logger) : IExceptionHandler
{
    private const int RetryAfterSeconds = 15;

    public async ValueTask<bool> TryHandleAsync(HttpContext httpContext, Exception exception, CancellationToken cancellationToken)
    {
        if (exception is not RetryLimitExceededException)
        {
            return false;
        }

        logger.LogWarning(exception, "Database still unavailable after retry policy exhausted; likely resuming from serverless auto-pause.");

        httpContext.Response.StatusCode = StatusCodes.Status503ServiceUnavailable;
        httpContext.Response.Headers.RetryAfter = RetryAfterSeconds.ToString();

        await httpContext.Response.WriteAsJsonAsync(new ProblemDetails
        {
            Status = StatusCodes.Status503ServiceUnavailable,
            Title = "Database is warming up",
            Detail = "The database is resuming from an idle pause. Please retry shortly."
        }, cancellationToken);

        return true;
    }
}
