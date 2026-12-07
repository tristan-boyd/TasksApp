using System.Net;

namespace TasksApi.Infrastructure.Security;

/// <summary>
/// Restores the real client IP for requests that came through the Cloudflare edge proxy
/// for use in the rate limiting middleware.
/// </summary>
public class EdgeProxyClientIpMiddleware(EdgeProxyVerifier verifier) : IMiddleware
{
    // Not X-Client-IP: Azure App Service's front end overwrites that header.
    public const string ClientIpHeader = "X-Edge-Client-IP";

    public Task InvokeAsync(HttpContext context, RequestDelegate next)
    {
        if (verifier.IsFromProxy(context.Request)
            && IPAddress.TryParse(context.Request.Headers[ClientIpHeader].ToString(), out var clientIp))
        {
            context.Connection.RemoteIpAddress = clientIp;
        }

        return next(context);
    }
}
