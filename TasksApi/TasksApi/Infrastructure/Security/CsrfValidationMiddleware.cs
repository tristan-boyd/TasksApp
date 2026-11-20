using Microsoft.AspNetCore.Antiforgery;

namespace TasksApi.Infrastructure.Security;

public class CsrfValidationMiddleware(IAntiforgery antiforgery) : IMiddleware
{
    // Callers can't have a CSRF token yet when they hit these: register/login are the
    // first request of a session, and refresh is the session-bootstrap call fired on
    // every page load before any token has been hydrated client-side. Their security
    // boundary is the credentials/opaque refresh-token cookie they require, not CSRF.
    private static readonly string[] TokenIssuingPaths = ["/api/Auth/register", "/api/Auth/login", "/api/Auth/refresh"];

    public async Task InvokeAsync(HttpContext context, RequestDelegate next)
    {
        var isTokenIssuing = TokenIssuingPaths.Any(path => context.Request.Path.StartsWithSegments(path));
        var isUnsafeMethod = HttpMethods.IsPost(context.Request.Method)
            || HttpMethods.IsPut(context.Request.Method)
            || HttpMethods.IsDelete(context.Request.Method);

        if (!isTokenIssuing && isUnsafeMethod)
        {
            try
            {
                await antiforgery.ValidateRequestAsync(context);
            }
            catch (AntiforgeryValidationException)
            {
                context.Response.StatusCode = StatusCodes.Status400BadRequest;
                return;
            }
        }

        await next(context);
    }
}
