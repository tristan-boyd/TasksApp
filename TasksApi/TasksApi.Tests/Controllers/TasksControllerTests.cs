using TasksApi.Controllers;
using Moq;
using TasksApi.Services;
using Microsoft.AspNetCore.Mvc;
using TasksApi.Models;

namespace TasksApi.Tests.Controllers;

public class TasksControllerTests
{
    [Fact]
    public async Task GetTasks_NoTasks_ReturnsOkObjectWithEmptyList()
    {
        var _taskService = new Mock<ITaskService>();
        var _projectService = new Mock<IProjectService>();
        _taskService.Setup(service => service.GetAllTasksAsync()).ReturnsAsync([]);
        var controller = new TasksController(_taskService.Object, _projectService.Object);

        var result = await controller.GetTasks();

        var okResult = Assert.IsType<OkObjectResult>(result);
        var taskList = Assert.IsType<List<TaskItem>>(okResult.Value);
        Assert.Empty(taskList);
    }

    [Fact]
    public async Task GetTasks_ServiceReturnsOneItem_ReturnsOkObjectWithThatItem()
    {
        var _taskService = new Mock<ITaskService>();
        var _projectService = new Mock<IProjectService>();
        var taskItemId = Guid.NewGuid();
        var taskItems = new List<TaskItem>() { new() { Id = taskItemId } };
        _taskService.Setup(service => service.GetAllTasksAsync()).ReturnsAsync(taskItems);
        var controller = new TasksController(_taskService.Object, _projectService.Object);

        var result = await controller.GetTasks();

        var okResult = Assert.IsType<OkObjectResult>(result);
        var taskList = Assert.IsType<List<TaskItem>>(okResult.Value);
        Assert.Single(taskList);
        Assert.Equal(taskItemId, taskList[0].Id);
    }

    [Fact]
    public async Task GetTasks_TaskServiceThrowsException_ThrowsException()
    {
        var _taskService = new Mock<ITaskService>();
        var _projectService = new Mock<IProjectService>();
        _taskService.Setup(service => service.GetAllTasksAsync()).ThrowsAsync(new Exception());

        var controller = new TasksController(_taskService.Object, _projectService.Object);

        await Assert.ThrowsAsync<Exception>(controller.GetTasks);
    }

    [Fact]
    public async Task AddTask_ProjectExists_TaskServiceCalledAndReturnOk()
    {
        var _taskService = new Mock<ITaskService>();
        var _projectService = new Mock<IProjectService>();
        _projectService.Setup(service => service.GetProjectByIdAsync(It.IsAny<Guid>(), It.IsAny<Guid>())).ReturnsAsync(new Project());
        var controller = new TasksController(_taskService.Object, _projectService.Object);

        var response = await controller.AddTask(new CreateTaskItemRequest());

        _taskService.Verify(service => service.AddTaskAsync(It.IsAny<CreateTaskItemRequest>()), Times.Once);
        Assert.IsType<OkObjectResult>(response);
    }

    [Fact]
    public async Task AddTask_ProjectDoesNotExist_ReturnsBadRequest()
    {
        var _taskService = new Mock<ITaskService>();
        var _projectService = new Mock<IProjectService>();
        _projectService.Setup(service => service.GetProjectByIdAsync(It.IsAny<Guid>(), It.IsAny<Guid>())).ReturnsAsync((Project?)null);
        var controller = new TasksController(_taskService.Object, _projectService.Object);

        var response = await controller.AddTask(new CreateTaskItemRequest());

        Assert.IsType<BadRequestObjectResult>(response);
    }
}