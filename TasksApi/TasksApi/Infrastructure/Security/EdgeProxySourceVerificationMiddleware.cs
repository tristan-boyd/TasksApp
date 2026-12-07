namespace TasksApi.Infrastructure.Security;

public class EdgeProxySourceVerificationMiddleware(EdgeProxyVerifier verifier) : IMiddleware
{
    /// <summary>
    /// Return forbidden for any requests missing the secret from the edge proxy
    /// </summary>
    public Task InvokeAsync(HttpContext context, RequestDelegate next)
    {
        if (!verifier.IsFromProxy(context.Request))
        {
            context.Response.StatusCode = StatusCodes.Status403Forbidden;
            return Task.CompletedTask;
        }
        return next(context);
    }
}