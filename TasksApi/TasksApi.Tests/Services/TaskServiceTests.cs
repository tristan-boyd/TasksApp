using Microsoft.EntityFrameworkCore;
using TasksApi.Data;
using TasksApi.Services;
using TasksApi.Models;

namespace TasksApi.Tests.Services;

public class TaskServiceTests
{
    private readonly AppDbContext _context;

    public TaskServiceTests()
    {
        var options = new DbContextOptionsBuilder<AppDbContext>()
            .UseInMemoryDatabase(databaseName: Guid.NewGuid().ToString())
            .Options;

        _context = new AppDbContext(options);
        _context.Database.EnsureCreated();
    }

    private const string defaultTaskName = "Default test task name";
    private static CreateTaskItemRequest CreateTestCreateTaskRequest(string name = defaultTaskName, Guid? projectId = null)
    {
        return new CreateTaskItemRequest
        {
            Name = name,
            Description = "Default test task description",
            ProjectId = projectId ?? Guid.NewGuid(),
        };
    }

    [Fact]
    public async Task GetAllTasks_NoTasks_ReturnsEmptyList()
    {
        var taskService = new TaskService(_context);

        var result = await taskService.GetAllTasksAsync();

        Assert.Empty(result);
    }

    [Fact]
    public async Task GetAllTasks_TwoTasks_ReturnsTwoTasks()
    {
        var taskService = new TaskService(_context);

        await taskService.AddTaskAsync(CreateTestCreateTaskRequest("Task 1"));
        await taskService.AddTaskAsync(CreateTestCreateTaskRequest("Task 2"));
        var result = await taskService.GetAllTasksAsync();

        Assert.Equal(2, result.Count);
    }

    [Fact]
    public async Task GetTasksByProjectId_ValidProjectId_ReturnsTasks()
    {
        var taskService = new TaskService(_context);
        var projectId = Guid.NewGuid();

        await taskService.AddTaskAsync(CreateTestCreateTaskRequest("Task 1", projectId));
        await taskService.AddTaskAsync(CreateTestCreateTaskRequest("Task 2", projectId));

        var result = await taskService.GetTasksByProjectIdAsync(projectId);

        Assert.Equal(2, result.Count);
    }

    [Fact]
    public async Task AddTask_HasProject_ShouldPersistToDatabase()
    {
        var taskService = new TaskService(_context);

        await taskService.AddTaskAsync(CreateTestCreateTaskRequest());
        var taskItemsFromDb = await _context.TaskItems.FirstOrDefaultAsync(t => t.Name == defaultTaskName);

        Assert.NotNull(taskItemsFromDb);
        Assert.Equal(defaultTaskName, taskItemsFromDb.Name);
    }

    [Fact]
    public async Task AddTask_HasProject_ShouldReturnCreatedTask()
    {
        var taskService = new TaskService(_context);

        var createdTask = await taskService.AddTaskAsync(CreateTestCreateTaskRequest());

        Assert.NotNull(createdTask);
        Assert.Equal(defaultTaskName, createdTask.Name);
        Assert.NotEqual(Guid.Empty, createdTask.Id);
        Assert.NotEqual(default, createdTask.CreatedAt);
    }

    [Fact]
    public async Task AddTask_NoProject_ShouldThrowArgumentException()
    {
        var taskService = new TaskService(_context);
        var taskWithoutProject = new CreateTaskItemRequest
        {
            Name = "Task without project",
            Description = "This task has no associated project",
            ProjectId = Guid.Empty
        };

        await Assert.ThrowsAsync<ArgumentException>(() => taskService.AddTaskAsync(taskWithoutProject));
    }
}
