using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.Options;
using TasksApi.Infrastructure.Security;

namespace TasksApi.Tests.Infrastructure.Security;

public class EdgeProxySourceVerificationMiddlewareTests
{
    private const string Secret = "test-shared-secret";

    private static async Task<(bool NextCalled, int StatusCode)> RunAsync(string? sentSecret, string? configuredSecret = Secret)
    {
        var verifier = new EdgeProxyVerifier(Options.Create(new EdgeProxyOptions { SharedSecret = configuredSecret }));
        var middleware = new EdgeProxySourceVerificationMiddleware(verifier);
        var context = new DefaultHttpContext();
        if (sentSecret is not null) context.Request.Headers[EdgeProxyVerifier.SecretHeader] = sentSecret;

        var nextCalled = false;
        await middleware.InvokeAsync(context, _ => { nextCalled = true; return Task.CompletedTask; });

        return (nextCalled, context.Response.StatusCode);
    }

    [Fact]
    public async Task FromProxy_CallsNext()
    {
        var (nextCalled, statusCode) = await RunAsync(Secret);

        Assert.True(nextCalled);
        Assert.Equal(StatusCodes.Status200OK, statusCode);
    }

    [Theory]
    [InlineData("wrong")]
    [InlineData("")]
    [InlineData(null)]
    public async Task NotFromProxy_Returns403WithoutCallingNext(string? sentSecret)
    {
        var (nextCalled, statusCode) = await RunAsync(sentSecret);

        Assert.False(nextCalled);
        Assert.Equal(StatusCodes.Status403Forbidden, statusCode);
    }

    [Fact]
    public async Task NoSecretConfigured_Returns403WithoutCallingNext()
    {
        var (nextCalled, statusCode) = await RunAsync(sentSecret: "", configuredSecret: null);

        Assert.False(nextCalled);
        Assert.Equal(StatusCodes.Status403Forbidden, statusCode);
    }
}
