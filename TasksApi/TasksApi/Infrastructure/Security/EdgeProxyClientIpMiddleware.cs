using System.Net;
using System.Security.Cryptography;
using System.Text;
using Microsoft.Extensions.Options;

namespace TasksApi.Infrastructure.Security;

/// <summary>
/// Restores the real client IP for requests that came through the Cloudflare edge proxy.
/// Behind the Worker, RemoteIpAddress (even after UseForwardedHeaders) is a Cloudflare egress
/// IP shared by every user, which collapses the per-IP rate limit partitions into one.
/// The Worker sends the client IP (from CF-Connecting-IP) plus a shared secret; the IP is only
/// trusted when the secret matches, so direct callers of the App Service can't spoof it.
/// </summary>
public class EdgeProxyClientIpMiddleware(IOptions<EdgeProxyOptions> options) : IMiddleware
{
    // Not X-Client-IP: Azure App Service's front end overwrites that header.
    public const string ClientIpHeader = "X-Edge-Client-IP";
    public const string SecretHeader = "X-Edge-Proxy-Secret";

    private readonly byte[]? _secret = string.IsNullOrEmpty(options.Value.SharedSecret)
        ? null
        : Encoding.UTF8.GetBytes(options.Value.SharedSecret);

    public Task InvokeAsync(HttpContext context, RequestDelegate next)
    {
        if (_secret is not null
            && context.Request.Headers.TryGetValue(SecretHeader, out var providedSecret)
            && CryptographicOperations.FixedTimeEquals(Encoding.UTF8.GetBytes(providedSecret.ToString()), _secret)
            && IPAddress.TryParse(context.Request.Headers[ClientIpHeader].ToString(), out var clientIp))
        {
            context.Connection.RemoteIpAddress = clientIp;
        }

        return next(context);
    }
}
