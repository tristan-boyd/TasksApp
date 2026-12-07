using System.Net;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.Options;
using TasksApi.Infrastructure.Security;

namespace TasksApi.Tests.Infrastructure.Security;

public class EdgeProxyClientIpMiddlewareTests
{
    private const string Secret = "test-shared-secret";
    private static readonly IPAddress ProxyIp = IPAddress.Parse("2a06:98c0:3600::103");

    private static async Task<IPAddress?> RunAndReturnClientIpAsync(string? sentSecret, string? clientIp)
    {
        var verifier = new EdgeProxyVerifier(Options.Create(new EdgeProxyOptions { SharedSecret = Secret }));
        var middleware = new EdgeProxyClientIpMiddleware(verifier);
        var context = new DefaultHttpContext();
        context.Connection.RemoteIpAddress = ProxyIp;
        if (sentSecret is not null) context.Request.Headers[EdgeProxyVerifier.SecretHeader] = sentSecret;
        if (clientIp is not null) context.Request.Headers[EdgeProxyClientIpMiddleware.ClientIpHeader] = clientIp;

        var nextCalled = false;
        await middleware.InvokeAsync(context, _ => { nextCalled = true; return Task.CompletedTask; });

        Assert.True(nextCalled);
        return context.Connection.RemoteIpAddress;
    }

    [Theory]
    [InlineData("203.0.113.7")]
    [InlineData("2001:db8::1")]
    public async Task FromProxy_UsesClientIpHeader(string clientIp)
    {
        Assert.Equal(IPAddress.Parse(clientIp), await RunAndReturnClientIpAsync(Secret, clientIp));
    }

    [Theory]
    [InlineData("wrong")]
    [InlineData(null)]
    public async Task NotFromProxy_KeepsRemoteIp(string? sentSecret)
    {
        Assert.Equal(ProxyIp, await RunAndReturnClientIpAsync(sentSecret, "203.0.113.7"));
    }

    [Theory]
    [InlineData(null)]
    [InlineData("")]
    [InlineData("not-an-ip")]
    public async Task FromProxy_InvalidClientIp_KeepsRemoteIp(string? clientIp)
    {
        Assert.Equal(ProxyIp, await RunAndReturnClientIpAsync(Secret, clientIp));
    }
}
