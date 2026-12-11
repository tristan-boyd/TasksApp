using TasksApi.Controllers;
using Moq;
using TasksApi.Services;
using Microsoft.AspNetCore.Mvc;
using TasksApi.Models;
using System.Security.Claims;
using Microsoft.AspNetCore.Http;

namespace TasksApi.Tests.Controllers;

public class TasksControllerTests
{
    private static TasksController GetTasksControllerWithContext(ITaskService taskService, IProjectService projectService)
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
        return new TasksController(taskService, projectService)
        {
            ControllerContext = controllerContext
        };
    }

    [Fact]
    public async Task GetTasks_NoTasks_ReturnsOkObjectWithEmptyList()
    {
        var _taskService = new Mock<ITaskService>();
        var _projectService = new Mock<IProjectService>();
        _taskService.Setup(service => service.GetAllTasksAsync(It.IsAny<Guid>())).ReturnsAsync([]);
        var controller = GetTasksControllerWithContext(_taskService.Object, _projectService.Object);

        var result = await controller.GetTasks();

        var okResult = Assert.IsType<OkObjectResult>(result);
        var taskList = Assert.IsType<List<TaskItemResponse>>(okResult.Value);
        Assert.Empty(taskList);
    }

    [Fact]
    public async Task GetTasks_ServiceReturnsOneItem_ReturnsOkObjectWithThatItem()
    {
        var _taskService = new Mock<ITaskService>();
        var _projectService = new Mock<IProjectService>();
        var taskItemId = Guid.NewGuid();
        var taskItems = new List<TaskItemResponse> { new(taskItemId, "name", "description", DateTime.UtcNow, DateTime.UtcNow, Guid.NewGuid(), TaskItemStatus.InProgress, 0) };
        _taskService.Setup(service => service.GetAllTasksAsync(It.IsAny<Guid>())).ReturnsAsync(taskItems);
        var controller = GetTasksControllerWithContext(_taskService.Object, _projectService.Object);

        var result = await controller.GetTasks();

        var okResult = Assert.IsType<OkObjectResult>(result);
        var taskList = Assert.IsType<List<TaskItemResponse>>(okResult.Value);
        Assert.Single(taskList);
        Assert.Equal(taskItemId, taskList[0].Id);
    }

    [Fact]
    public async Task GetTasks_TaskServiceThrowsException_ThrowsException()
    {
        var _taskService = new Mock<ITaskService>();
        var _projectService = new Mock<IProjectService>();
        _taskService.Setup(service => service.GetAllTasksAsync(It.IsAny<Guid>())).ThrowsAsync(new Exception());

        var controller = GetTasksControllerWithContext(_taskService.Object, _projectService.Object);

        await Assert.ThrowsAsync<Exception>(controller.GetTasks);
    }

    [Fact]
    public async Task AddTask_ProjectExists_TaskServiceCalledAndReturnOk()
    {
        var _taskService = new Mock<ITaskService>();
        var _projectService = new Mock<IProjectService>();
        var projectResponse = new ProjectResponse(Guid.NewGuid(), "name", "description", DateTime.UtcNow);
        _projectService.Setup(service => service.GetProjectByIdAsync(It.IsAny<Guid>(), It.IsAny<Guid>())).ReturnsAsync(projectResponse);
        var controller = GetTasksControllerWithContext(_taskService.Object, _projectService.Object);

        var response = await controller.AddTask(new CreateTaskItemRequest());

        _taskService.Verify(service => service.AddTaskAsync(It.IsAny<CreateTaskItemRequest>()), Times.Once);
        Assert.IsType<OkObjectResult>(response);
    }

    [Fact]
    public async Task AddTask_ProjectDoesNotExist_ReturnsBadRequest()
    {
        var _taskService = new Mock<ITaskService>();
        var _projectService = new Mock<IProjectService>();
        _projectService.Setup(service => service.GetProjectByIdAsync(It.IsAny<Guid>(), It.IsAny<Guid>())).ReturnsAsync((ProjectResponse?)null);
        var controller = GetTasksControllerWithContext(_taskService.Object, _projectService.Object);

        var response = await controller.AddTask(new CreateTaskItemRequest());

        Assert.IsType<BadRequestObjectResult>(response);
    }
}