using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.Options;
using TasksApi.Infrastructure.Security;

namespace TasksApi.Tests.Infrastructure.Security;

public class EdgeProxyVerifierTests
{
    private const string Secret = "test-shared-secret";

    private static bool IsFromProxy(string? configuredSecret, string? sentSecret)
    {
        var verifier = new EdgeProxyVerifier(Options.Create(new EdgeProxyOptions { SharedSecret = configuredSecret }));
        var context = new DefaultHttpContext();
        if (sentSecret is not null) context.Request.Headers[EdgeProxyVerifier.SecretHeader] = sentSecret;

        return verifier.IsFromProxy(context.Request);
    }

    [Fact]
    public void MatchingSecret_IsFromProxy()
    {
        Assert.True(IsFromProxy(Secret, Secret));
    }

    [Theory]
    [InlineData("wrong")]
    [InlineData("")]
    [InlineData("test-shared-secret-extra")]
    [InlineData("TEST-SHARED-SECRET")]
    public void NonMatchingSecret_IsNotFromProxy(string sentSecret)
    {
        Assert.False(IsFromProxy(Secret, sentSecret));
    }

    [Fact]
    public void MissingSecretHeader_IsNotFromProxy()
    {
        Assert.False(IsFromProxy(Secret, null));
    }

    [Theory]
    [InlineData(null)]
    [InlineData("")]
    public void NoSecretConfigured_IsNeverFromProxy(string? configured)
    {
        Assert.False(IsFromProxy(configured, ""));
        Assert.False(IsFromProxy(configured, null));
    }
}
