using TasksApi.Controllers;
using Moq;
using Microsoft.AspNetCore.Mvc;
using TasksApi.Services;
using TasksApi.Models;
using System.Security.Claims;
using Microsoft.AspNetCore.Http;

namespace TasksApi.Tests.Controllers;

public class ProjectsControllerTests
{

    public ProjectsControllerTests()
    {

    }
    private static ProjectsController GetProjectsControllerWithContext(IProjectService projectService, ITaskService taskService)
    {
        var claims = new List<Claim>
        {
            new(ClaimTypes.NameIdentifier, Guid.NewGuid().ToString())
        };
        var identity = new ClaimsIdentity(claims, "TestAuthType");
        var claimsPrincipal = new ClaimsPrincipal(identity);
        var controllerContext = new ControllerContext
        {
            HttpContext = new DefaultHttpContext { User = claimsPrincipal }
        };
        return new ProjectsController(projectService, taskService)
        {
            ControllerContext = controllerContext
        };
    }


    [Fact]
    public async Task GetProjects_ReturnsOkResult()
    {
        var mockProjectService = new Mock<IProjectService>();
        var mockTaskService = new Mock<ITaskService>();
        var controller = GetProjectsControllerWithContext(mockProjectService.Object, mockTaskService.Object);
        mockProjectService.Setup(service => service.GetAllProjectsAsync(It.IsAny<Guid>())).ReturnsAsync([]);

        var result = await controller.GetProjects();

        Assert.IsType<OkObjectResult>(result);
    }

    [Fact]
    public async Task GetProjects_ProjectServiceThrowsException_ThrowsException()
    {

        var mockProjectService = new Mock<IProjectService>();
        var mockTaskService = new Mock<ITaskService>();
        var controller = GetProjectsControllerWithContext(mockProjectService.Object, mockTaskService.Object);
        mockProjectService.Setup(service => service.GetAllProjectsAsync(It.IsAny<Guid>())).ThrowsAsync(new Exception());

        await Assert.ThrowsAsync<Exception>(controller.GetProjects);
    }

    [Fact]
    public async Task GetProjectById_ExistingProject_ReturnsOkResult()
    {
        var mockProjectService = new Mock<IProjectService>();
        var mockTaskService = new Mock<ITaskService>();
        var controller = GetProjectsControllerWithContext(mockProjectService.Object, mockTaskService.Object);
        var projectId = Guid.NewGuid();
        var projectResponse = new ProjectResponse(projectId, "name", "description", DateTime.Now);
        mockProjectService.Setup(service => service.GetProjectByIdAsync(projectId, It.IsAny<Guid>())).ReturnsAsync(projectResponse);

        var result = await controller.GetProjectById(projectId);

        Assert.IsType<OkObjectResult>(result);
    }

    [Fact]
    public async Task GetProjectById_NonExistingProject_ReturnsNotFound()
    {
        var mockProjectService = new Mock<IProjectService>();
        var mockTaskService = new Mock<ITaskService>();
        var controller = GetProjectsControllerWithContext(mockProjectService.Object, mockTaskService.Object);
        var projectId = Guid.NewGuid();
        mockProjectService.Setup(service => service.GetProjectByIdAsync(projectId, It.IsAny<Guid>())).ReturnsAsync((ProjectResponse?)null);

        var result = await controller.GetProjectById(projectId);

        Assert.IsType<NotFoundResult>(result);
    }

    [Fact]
    public async Task GetTasksByProjectId_ExistingProject_ReturnsOkResult()
    {
        var mockProjectService = new Mock<IProjectService>();
        var mockTaskService = new Mock<ITaskService>();
        var controller = GetProjectsControllerWithContext(mockProjectService.Object, mockTaskService.Object);
        var projectId = Guid.NewGuid();
        var tasks = new List<TaskItemResponse> { new(Guid.NewGuid(), "name", "description", DateTime.UtcNow, DateTime.UtcNow, projectId, TaskItemStatus.InProgress, 0) };
        mockTaskService.Setup(service => service.GetTasksByProjectIdAsync(projectId, It.IsAny<Guid>())).ReturnsAsync(tasks);

        var result = await controller.GetTasksByProjectId(projectId);

        Assert.IsType<OkObjectResult>(result);
    }

    [Fact]
    public async Task AddProject_GoodRequest_ReturnsOkObjectResultWithProject()
    {
        var mockProjectService = new Mock<IProjectService>();
        var mockTaskService = new Mock<ITaskService>();
        var controller = GetProjectsControllerWithContext(mockProjectService.Object, mockTaskService.Object);
        var projectResponse = new ProjectResponse(Guid.NewGuid(), "name", "description", DateTime.Now);
        mockProjectService.Setup(service => service.AddProjectAsync(It.IsAny<CreateProjectRequest>(), It.IsAny<Guid>())).ReturnsAsync(projectResponse);

        var result = await controller.AddProject(new CreateProjectRequest() { Name = "Test Project" });

        Assert.IsType<OkObjectResult>(result);
        Assert.IsType<ProjectResponse>(((OkObjectResult)result).Value);
    }

    [Fact]
    public async Task AddProject_MissingProjectName_ReturnsBadRequest()
    {
        var mockProjectService = new Mock<IProjectService>();
        var mockTaskService = new Mock<ITaskService>();
        var controller = GetProjectsControllerWithContext(mockProjectService.Object, mockTaskService.Object);

        var result = await controller.AddProject(new CreateProjectRequest());

        Assert.IsType<BadRequestObjectResult>(result);
    }
}