using Microsoft.EntityFrameworkCore;
using TasksApi.Data;
using TasksApi.Services;

namespace TasksApi.Tests.Services;

public class TaskServiceTests
{
    private readonly AppDbContext _context;

    public TaskServiceTests()
    {
        // Guid ensures a completely isolated database per test method
        var options = new DbContextOptionsBuilder<AppDbContext>()
            .UseInMemoryDatabase(databaseName: Guid.NewGuid().ToString())
            .Options;

        _context = new AppDbContext(options);
        _context.Database.EnsureCreated();
    }

    private void Dispose()
    {
        _context.Database.EnsureDeleted();
        _context.Dispose();
    }

    [Fact]
    public async Task GetAllTasks_NoTasks_ReturnsEmptyList()
    {
        var taskService = new TaskService(_context);
        var result = await taskService.GetAllTasksAsync();
        Assert.Empty(result);
    }

    [Fact]
    public async Task AddTask_ShouldPersistToDatabase()
    {
        var taskService = new TaskService(_context);
        var taskName = "Test Task";
        await taskService.AddTaskAsync(new Models.TaskItem()
        {
            Name = taskName
        });
        var taskFromDb = await _context.TaskItems.FirstOrDefaultAsync(t => t.Name == taskName);

        Assert.NotNull(taskFromDb);
    }

    [Fact]
    public async Task GetAllTasks_OneTask_ReturnsTask()
    {
        var taskService = new TaskService(_context);
        await taskService.AddTaskAsync(new Models.TaskItem());
        var result = await taskService.GetAllTasksAsync();
        Assert.Single(result);
    }
}
