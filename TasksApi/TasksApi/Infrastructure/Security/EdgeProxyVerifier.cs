using System.Security.Cryptography;
using System.Text;
using Microsoft.Extensions.Options;

namespace TasksApi.Infrastructure.Security;

/// <summary>
/// Decides whether a request came through the Cloudflare edge proxy (infra/edge-proxy),
/// by checking the shared secret the Worker adds to every API request.
/// </summary>
public class EdgeProxyVerifier(IOptions<EdgeProxyOptions> options)
{
    public const string SecretHeader = "X-Edge-Proxy-Secret";

    private readonly byte[]? _secret = string.IsNullOrEmpty(options.Value.SharedSecret)
        ? null
        : Encoding.UTF8.GetBytes(options.Value.SharedSecret);

    public bool IsFromProxy(HttpRequest request)
    {
        if (_secret is null || !request.Headers.TryGetValue(SecretHeader, out var providedSecret))
        {
            return false;
        }

        // Constant-time comparison so response timing doesn't leak how much of the secret matched.
        return CryptographicOperations.FixedTimeEquals(Encoding.UTF8.GetBytes(providedSecret.ToString()), _secret);
    }
}
