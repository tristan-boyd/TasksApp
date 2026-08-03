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
    private static TaskItem CreateTestTask(string name = defaultTaskName)
    {
        return new TaskItem
        {
            Name = name,
            ProjectId = Guid.NewGuid(),
            Project = new Project()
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
    public async Task AddTask_HasProject_ShouldPersistToDatabase()
    {
        var taskService = new TaskService(_context);

        await taskService.AddTaskAsync(CreateTestTask());
        var taskItemsFromDb = await _context.TaskItems.FirstOrDefaultAsync(t => t.Name == defaultTaskName);

        Assert.NotNull(taskItemsFromDb);
        Assert.Equal(defaultTaskName, taskItemsFromDb.Name);
    }

    [Fact]
    public async Task AddTask_NoProject_ShouldThrowArgumentException()
    {
        var taskService = new TaskService(_context);
        var task = new TaskItem();

        await Assert.ThrowsAsync<ArgumentException>(async () => await taskService.AddTaskAsync(task));
        var taskItemsFromDb = await _context.TaskItems.FirstOrDefaultAsync(t => t.Name == defaultTaskName);
        Assert.Null(taskItemsFromDb);
    }

    [Fact]
    public async Task GetAllTasks_TwoTasks_ReturnsTwoTasks()
    {
        var taskService = new TaskService(_context);

        await taskService.AddTaskAsync(CreateTestTask("Project 1"));
        await taskService.AddTaskAsync(CreateTestTask("Project 2"));
        var result = await taskService.GetAllTasksAsync();

        Assert.Equal(2, result.Count);
    }
}
