namespace TasksApi.Infrastructure.Security;

public class EdgeProxyOptions
{
    // Shared with the Cloudflare Worker (infra/edge-proxy) as the EDGE_PROXY_SHARED_SECRET secret.
    // Set in Key Vault as EdgeProxy--SharedSecret.
    public string? SharedSecret { get; set; }
}
