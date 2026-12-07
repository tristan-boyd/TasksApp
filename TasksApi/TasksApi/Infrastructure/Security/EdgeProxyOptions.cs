namespace TasksApi.Infrastructure.Security;

public class EdgeProxyOptions
{
    // Shared with the Cloudflare Worker (infra/edge-proxy) as the EDGE_PROXY_SHARED_SECRET secret.
    // Set in Key Vault as EdgeProxy--SharedSecret.
    public string? SharedSecret { get; set; }

    // When true, requests that didn't come through the edge proxy are rejected.
    // Only turn on once SharedSecret is set on both the API and the Worker.
    public bool RequireProxy { get; set; }
}
