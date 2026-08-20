using TasksApi.Controllers;
using Moq;
using Microsoft.AspNetCore.Mvc;
using TasksApi.Infrastructure.Authentication;
using Microsoft.AspNetCore.Identity;
using TasksApi.Models;
using Microsoft.AspNetCore.Http;

namespace TasksApi.Tests.Controllers;

public class AuthControllerTests
{
    private static Mock<UserManager<ApplicationUser>> GetMockUserManager()
    {
        var mockUserStore = new Mock<IUserStore<ApplicationUser>>();
        return new Mock<UserManager<ApplicationUser>>(mockUserStore.Object, null!, null!, null!, null!, null!, null!, null!, null!);
    }

    [Fact]
    public async Task ResisterUser_NoExistingEmail_ReturnsOkResultWithAuthResponse()
    {
        var mockUserManager = GetMockUserManager();
        var mockTokenService = new Mock<ITokenService>();
        var httpContext = new DefaultHttpContext();
        var controller = new AuthController(mockUserManager.Object, mockTokenService.Object)
        {
            ControllerContext = new ControllerContext
            {
                HttpContext = httpContext
            }
        };
        mockUserManager.Setup(um => um.FindByEmailAsync(It.IsAny<string>())).ReturnsAsync((ApplicationUser?)null);
        mockUserManager.Setup(um => um.CreateAsync(It.IsAny<ApplicationUser>(), It.IsAny<string>())).ReturnsAsync(IdentityResult.Success);
        var accessToken = "testAccessToken";
        var refreshToken = "testRefreshToken";

        mockTokenService.Setup(ts => ts.CreateAccessToken(It.IsAny<Guid>(), It.IsAny<DateTime>())).Returns(accessToken);
        mockTokenService.Setup(ts => ts.CreateRefreshTokenAsync(It.IsAny<Guid>(), It.IsAny<DateTime>())).ReturnsAsync(refreshToken);

        var result = await controller.Register(new());

        var okResult = Assert.IsType<OkResult>(result);
        Assert.True(httpContext.Response.Headers.TryGetValue("Set-Cookie", out var cookieHeader));
        Assert.Contains($"X-Access-Token={accessToken}", cookieHeader.ToString());
        Assert.Contains($"X-Refresh-Token={refreshToken}", cookieHeader.ToString());
    }

    [Fact]
    public async Task ResisterUser_ExistingEmail_ReturnsBadReqest()
    {
        var mockUserManager = GetMockUserManager();
        var mockTokenService = new Mock<ITokenService>();
        var httpContext = new DefaultHttpContext();
        var controller = new AuthController(mockUserManager.Object, mockTokenService.Object)
        {
            ControllerContext = new ControllerContext
            {
                HttpContext = httpContext
            }
        };
        mockUserManager.Setup(service => service.FindByEmailAsync(It.IsAny<string>())).ReturnsAsync(new ApplicationUser());

        var result = await controller.Register(new());

        Assert.IsType<BadRequestObjectResult>(result);
    }

    [Fact]
    public async Task ResisterUser_UserManagerException_ThrowsException()
    {
        var mockUserManager = GetMockUserManager();
        var mockTokenService = new Mock<ITokenService>();
        var controller = new AuthController(mockUserManager.Object, mockTokenService.Object);
        mockUserManager.Setup(service => service.FindByEmailAsync(It.IsAny<string>())).ThrowsAsync(new Exception());

        await Assert.ThrowsAsync<Exception>(async () => await controller.Register(new()));
    }

    [Fact]
    public async Task ResisterUser_TokenServiceException_ThrowsException()
    {
        var mockUserManager = GetMockUserManager();
        var mockTokenService = new Mock<ITokenService>();
        var httpContext = new DefaultHttpContext();
        var controller = new AuthController(mockUserManager.Object, mockTokenService.Object)
        {
            ControllerContext = new ControllerContext
            {
                HttpContext = httpContext
            }
        };
        mockUserManager.Setup(service => service.FindByEmailAsync(It.IsAny<string>())).ReturnsAsync((ApplicationUser?)null);
        mockUserManager.Setup(service => service.CreateAsync(It.IsAny<ApplicationUser>(), It.IsAny<string>())).ReturnsAsync(IdentityResult.Success);
        mockTokenService.Setup(service => service.CreateAccessToken(It.IsAny<Guid>(), It.IsAny<DateTime>())).Throws(new Exception());
        await Assert.ThrowsAsync<Exception>(async () => await controller.Register(new()));
    }

    [Fact]
    public async Task ResisterUser_CreateUserErrors_ReturnsBadReqest()
    {
        var mockUserManager = GetMockUserManager();
        var mockTokenService = new Mock<ITokenService>();
        var httpContext = new DefaultHttpContext();
        var controller = new AuthController(mockUserManager.Object, mockTokenService.Object)
        {
            ControllerContext = new ControllerContext
            {
                HttpContext = httpContext
            }
        };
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

    // Todo: unit tests for login

    // Todo: unit tests for refresh


}