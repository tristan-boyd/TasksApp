using Microsoft.EntityFrameworkCore;
using TasksApi.Data;
using TasksApi.Controllers;
using Moq;
using TasksApi.Services;
using Microsoft.AspNetCore.Mvc;

namespace TasksApi.Tests.Controllers;

public class TaskControllerTests
{
    [Fact]
    public async Task GetTasks_NoTasks_ReturnsOkObjectWithEmptyList()
    {
        var _taskService = new Mock<ITaskService>();
        _taskService.Setup(service => service.GetAllTasksAsync()).ReturnsAsync([]);
        var controller = new TaskController(_taskService.Object);
        var result = await controller.GetTasks();
        var okResult = Assert.IsType<OkObjectResult>(result);
        var taskList = Assert.IsType<List<Models.TaskItem>>(okResult.Value);
        Assert.Empty(taskList);
    }

    [Fact]
    public async Task GetTasks_ServiceReturnsOneItem_ReturnsOkObjectWithThatItem()
    {
        var _taskService = new Mock<ITaskService>();
        var taskItemId = Guid.NewGuid();
        var taskItems = new List<Models.TaskItem>() { new() { Id = taskItemId } };
        _taskService.Setup(service => service.GetAllTasksAsync()).ReturnsAsync(taskItems);
        var controller = new TaskController(_taskService.Object);
        var result = await controller.GetTasks();
        var okResult = Assert.IsType<OkObjectResult>(result);
        var taskList = Assert.IsType<List<Models.TaskItem>>(okResult.Value);
        Assert.Single(taskList);
        Assert.Equal(taskItemId, taskList[0].Id);
    }

    [Fact]
    public async Task GetTasks_TaskServiceThrowsException_ThrowsException()
    {
        var _taskService = new Mock<ITaskService>();
        _taskService.Setup(service => service.GetAllTasksAsync()).ThrowsAsync(new Exception());
        var controller = new TaskController(_taskService.Object);
        await Assert.ThrowsAsync<Exception>(controller.GetTasks);

    }

    [Fact]
    public async Task AddTask_NoIssues_TaskServiceCalledAndReturnOk()
    {
        var _taskService = new Mock<ITaskService>();
        var controller = new TaskController(_taskService.Object);
        var response = await controller.AddTask(new Models.TaskItem());
        _taskService.Verify(service => service.AddTaskAsync(It.IsAny<Models.TaskItem>()), Times.Once);
        Assert.IsType<OkResult>(response);
    }
}