using TasksApi.Controllers;
using Moq;
using Microsoft.AspNetCore.Mvc;
using TasksApi.Infrastructure.Authentication;
using Microsoft.AspNetCore.Identity;
using TasksApi.Models;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Antiforgery;

namespace TasksApi.Tests.Controllers;

public class AuthControllerTests
{
    private static Mock<UserManager<ApplicationUser>> GetMockUserManager()
    {
        var mockUserStore = new Mock<IUserStore<ApplicationUser>>();
        return new Mock<UserManager<ApplicationUser>>(mockUserStore.Object, null!, null!, null!, null!, null!, null!, null!, null!);
    }

    private static Mock<SignInManager<ApplicationUser>> GetMockSignInManager(Mock<UserManager<ApplicationUser>> mockUserManager)
    {
        var contextAccessor = new Mock<IHttpContextAccessor>();
        var claimsFactory = new Mock<IUserClaimsPrincipalFactory<ApplicationUser>>();
        return new Mock<SignInManager<ApplicationUser>>(
            mockUserManager.Object, contextAccessor.Object, claimsFactory.Object,
            null!, null!, null!, null!);
    }

    private static AuthController AuthControllerWithContext(UserManager<ApplicationUser> userManager, SignInManager<ApplicationUser> signInManager, ITokenService tokenService, DefaultHttpContext httpContext, IAntiforgery antiforgery)
    {
        return new AuthController(userManager, signInManager, tokenService, antiforgery)
        {
            ControllerContext = new ControllerContext
            {
                HttpContext = httpContext
            }
        };
    }

    [Fact]
    public async Task ResisterUser_NoExistingEmail_ReturnsOkResultWithAuthResponse()
    {
        var mockUserManager = GetMockUserManager();
        var mockSignInManager = GetMockSignInManager(mockUserManager);
        var mockTokenService = new Mock<ITokenService>();
        var httpContext = new DefaultHttpContext();
        var mockAntiforgery = new Mock<IAntiforgery>();
        mockAntiforgery.Setup(af => af.GetAndStoreTokens(It.IsAny<HttpContext>())).Returns(new AntiforgeryTokenSet("request", "cookie", "fieldName", "headerName"));
        var controller = AuthControllerWithContext(mockUserManager.Object, mockSignInManager.Object, mockTokenService.Object, httpContext, mockAntiforgery.Object);
        mockUserManager.Setup(um => um.FindByEmailAsync(It.IsAny<string>())).ReturnsAsync((ApplicationUser?)null);
        mockUserManager.Setup(um => um.CreateAsync(It.IsAny<ApplicationUser>(), It.IsAny<string>())).ReturnsAsync(IdentityResult.Success);
        var accessToken = "testAccessToken";
        var refreshToken = "testRefreshToken";
        mockTokenService.Setup(ts => ts.CreateAccessToken(It.IsAny<Guid>())).Returns(accessToken);
        mockTokenService.Setup(ts => ts.CreateRefreshTokenAsync(It.IsAny<Guid>())).ReturnsAsync(refreshToken);

        var result = await controller.Register(new());

        var okResult = Assert.IsType<OkObjectResult>(result);
        Assert.True(httpContext.Response.Headers.TryGetValue("Set-Cookie", out var cookieHeader));
        Assert.Contains($"access-token={accessToken}", cookieHeader.ToString());
        Assert.Contains($"refresh-token={refreshToken}", cookieHeader.ToString());
    }

    [Fact]
    public async Task ResisterUser_ExistingEmail_ReturnsBadReqest()
    {
        var mockUserManager = GetMockUserManager();
        var mockSignInManager = GetMockSignInManager(mockUserManager);
        var mockAntiforgery = new Mock<IAntiforgery>();
        mockAntiforgery.Setup(af => af.GetAndStoreTokens(It.IsAny<HttpContext>())).Returns(new AntiforgeryTokenSet("request", "cookie", "fieldName", "headerName"));
        var controller = AuthControllerWithContext(mockUserManager.Object, mockSignInManager.Object, new Mock<ITokenService>().Object, new DefaultHttpContext(), mockAntiforgery.Object);
        mockUserManager.Setup(service => service.FindByEmailAsync(It.IsAny<string>())).ReturnsAsync(new ApplicationUser());

        var result = await controller.Register(new());

        Assert.IsType<BadRequestObjectResult>(result);
    }

    [Fact]
    public async Task ResisterUser_UserManagerException_ThrowsException()
    {
        var mockUserManager = GetMockUserManager();
        var mockSignInManager = GetMockSignInManager(mockUserManager);
        var mockTokenService = new Mock<ITokenService>();
        var mockAntiforgery = new Mock<IAntiforgery>();
        mockAntiforgery.Setup(af => af.GetAndStoreTokens(It.IsAny<HttpContext>())).Returns(new AntiforgeryTokenSet("request", "cookie", "fieldName", "headerName"));
        var controller = AuthControllerWithContext(mockUserManager.Object, mockSignInManager.Object, mockTokenService.Object, new DefaultHttpContext(), mockAntiforgery.Object);
        var exceptionMessage = "test exception message";
        mockUserManager.Setup(service => service.FindByEmailAsync(It.IsAny<string>())).ThrowsAsync(new Exception(exceptionMessage));

        var exception = await Assert.ThrowsAsync<Exception>(async () => await controller.Register(new()));
        Assert.Equal(exceptionMessage, exception.Message);
    }

    [Fact]
    public async Task ResisterUser_TokenServiceException_ThrowsException()
    {
        var mockUserManager = GetMockUserManager();
        var mockSignInManager = GetMockSignInManager(mockUserManager);
        var mockTokenService = new Mock<ITokenService>();
        var httpContext = new DefaultHttpContext();
        var mockAntiforgery = new Mock<IAntiforgery>();
        mockAntiforgery.Setup(af => af.GetAndStoreTokens(It.IsAny<HttpContext>())).Returns(new AntiforgeryTokenSet("request", "cookie", "fieldName", "headerName"));
        var controller = AuthControllerWithContext(mockUserManager.Object, mockSignInManager.Object, mockTokenService.Object, new DefaultHttpContext(), mockAntiforgery.Object);
        mockUserManager.Setup(service => service.FindByEmailAsync(It.IsAny<string>())).ReturnsAsync((ApplicationUser?)null);
        mockUserManager.Setup(service => service.CreateAsync(It.IsAny<ApplicationUser>(), It.IsAny<string>())).ReturnsAsync(IdentityResult.Success);
        mockTokenService.Setup(service => service.CreateAccessToken(It.IsAny<Guid>())).Throws(new Exception());
        await Assert.ThrowsAsync<Exception>(async () => await controller.Register(new()));
    }

    [Fact]
    public async Task ResisterUser_CreateUserErrors_ReturnsBadReqest()
    {
        var mockUserManager = GetMockUserManager();
        var mockSignInManager = GetMockSignInManager(mockUserManager);
        var mockAntiforgery = new Mock<IAntiforgery>();
        mockAntiforgery.Setup(af => af.GetAndStoreTokens(It.IsAny<HttpContext>())).Returns(new AntiforgeryTokenSet("request", "cookie", "fieldName", "headerName"));
        var controller = AuthControllerWithContext(mockUserManager.Object, mockSignInManager.Object, new Mock<ITokenService>().Object, new DefaultHttpContext(), mockAntiforgery.Object);
        mockUserManager.Setup(service => service.FindByEmailAsync(It.IsAny<string>())).ReturnsAsync((ApplicationUser?)null);
        var errorDescription = "Test error description";
        var error = new IdentityError
        {
            Code = "testCode",
            Description = errorDescription
        };
        mockUserManager.Setup(service => service.CreateAsync(It.IsAny<ApplicationUser>(), It.IsAny<string>())).ReturnsAsync(IdentityResult.Failed(error));

        var result = await controller.Register(new());

        var badRequestResult = Assert.IsType<BadRequestObjectResult>(result);
    }

    [Fact]
    public async Task RegisterUser_Success_ReturnsCsrfTokenFromAntiforgeryService()
    {
        var mockUserManager = GetMockUserManager();
        var mockSignInManager = GetMockSignInManager(mockUserManager);
        var mockTokenService = new Mock<ITokenService>();
        var mockAntiforgery = new Mock<IAntiforgery>();
        var expectedCsrfToken = "expected-csrf-token";
        mockAntiforgery.Setup(af => af.GetAndStoreTokens(It.IsAny<HttpContext>()))
            .Returns(new AntiforgeryTokenSet(expectedCsrfToken, "cookie", "fieldName", "headerName"));
        var controller = AuthControllerWithContext(mockUserManager.Object, mockSignInManager.Object, mockTokenService.Object, new DefaultHttpContext(), mockAntiforgery.Object);
        mockUserManager.Setup(um => um.FindByEmailAsync(It.IsAny<string>())).ReturnsAsync((ApplicationUser?)null);
        mockUserManager.Setup(um => um.CreateAsync(It.IsAny<ApplicationUser>(), It.IsAny<string>())).ReturnsAsync(IdentityResult.Success);
        mockTokenService.Setup(ts => ts.CreateAccessToken(It.IsAny<Guid>())).Returns("testAccessToken");
        mockTokenService.Setup(ts => ts.CreateRefreshTokenAsync(It.IsAny<Guid>())).ReturnsAsync("testRefreshToken");

        var result = await controller.Register(new());

        var okResult = Assert.IsType<OkObjectResult>(result);
        var csrfTokenProperty = okResult.Value!.GetType().GetProperty("CsrfToken");
        Assert.NotNull(csrfTokenProperty);
        Assert.Equal(expectedCsrfToken, csrfTokenProperty.GetValue(okResult.Value));
        mockAntiforgery.Verify(af => af.GetAndStoreTokens(It.IsAny<HttpContext>()), Times.Once);
    }



    // Todo: unit tests for login

    // Todo: unit tests for refresh

    // Todo: unit tests for logout


}