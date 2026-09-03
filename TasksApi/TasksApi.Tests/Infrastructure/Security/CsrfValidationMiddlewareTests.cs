using Microsoft.AspNetCore.Antiforgery;
using Microsoft.AspNetCore.Http;
using Moq;
using TasksApi.Infrastructure.Security;

namespace TasksApi.Tests.Infrastructure.Security;

public class CsrfValidationMiddlewareTests
{
    private static (CsrfValidationMiddleware middleware, Mock<IAntiforgery> antiforgery) CreateMiddleware()
    {
        var mockAntiforgery = new Mock<IAntiforgery>();
        return (new CsrfValidationMiddleware(mockAntiforgery.Object), mockAntiforgery);
    }

    [Theory]
    [InlineData("POST")]
    [InlineData("PUT")]
    [InlineData("DELETE")]
    public async Task InvokeAsync_UnsafeMethodOnProtectedPath_ValidatesRequest(string method)
    {
        var (middleware, mockAntiforgery) = CreateMiddleware();
        var context = new DefaultHttpContext();
        context.Request.Method = method;
        context.Request.Path = "/Task";
        mockAntiforgery.Setup(af => af.ValidateRequestAsync(context)).Returns(Task.CompletedTask);
        var nextCalled = false;
        Task next(HttpContext _) { nextCalled = true; return Task.CompletedTask; }

        await middleware.InvokeAsync(context, next);

        mockAntiforgery.Verify(af => af.ValidateRequestAsync(context), Times.Once);
        Assert.True(nextCalled);
        Assert.Equal(StatusCodes.Status200OK, context.Response.StatusCode);
    }

    [Fact]
    public async Task InvokeAsync_ValidationFails_ReturnsBadRequestAndShortCircuits()
    {
        var (middleware, mockAntiforgery) = CreateMiddleware();
        var context = new DefaultHttpContext();
        context.Request.Method = "POST";
        context.Request.Path = "/Task";
        mockAntiforgery.Setup(af => af.ValidateRequestAsync(context))
            .ThrowsAsync(new AntiforgeryValidationException("invalid token"));
        var nextCalled = false;
        Task next(HttpContext _) { nextCalled = true; return Task.CompletedTask; }

        await middleware.InvokeAsync(context, next);

        Assert.False(nextCalled);
        Assert.Equal(StatusCodes.Status400BadRequest, context.Response.StatusCode);
    }

    [Theory]
    [InlineData("/Auth/register")]
    [InlineData("/Auth/login")]
    public async Task InvokeAsync_TokenIssuingPath_SkipsValidation(string path)
    {
        var (middleware, mockAntiforgery) = CreateMiddleware();
        var context = new DefaultHttpContext();
        context.Request.Method = "POST";
        context.Request.Path = path;
        var nextCalled = false;
        Task next(HttpContext _) { nextCalled = true; return Task.CompletedTask; }

        await middleware.InvokeAsync(context, next);

        mockAntiforgery.Verify(af => af.ValidateRequestAsync(It.IsAny<HttpContext>()), Times.Never);
        Assert.True(nextCalled);
    }

    [Fact]
    public async Task InvokeAsync_SafeMethod_SkipsValidation()
    {
        var (middleware, mockAntiforgery) = CreateMiddleware();
        var context = new DefaultHttpContext();
        context.Request.Method = "GET";
        context.Request.Path = "/Task";
        var nextCalled = false;
        Task next(HttpContext _) { nextCalled = true; return Task.CompletedTask; }

        await middleware.InvokeAsync(context, next);

        mockAntiforgery.Verify(af => af.ValidateRequestAsync(It.IsAny<HttpContext>()), Times.Never);
        Assert.True(nextCalled);
    }
}
