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
    private static CreateTaskItemRequest CreateTestCreateTaskRequest(Guid projectId, string name = defaultTaskName)
    {
        return new CreateTaskItemRequest
        {
            Name = name,
            Description = "Default test task description",
            ProjectId = projectId,
        };
    }

    [Fact]
    public async Task GetAllTasks_NoTasks_ReturnsEmptyList()
    {
        var taskService = new TaskService(_context);

        var result = await taskService.GetAllTasksAsync(Guid.NewGuid());

        Assert.Empty(result);
    }

    [Fact]
    public async Task GetAllTasks_TwoTasksFromSameUser_ReturnsTwoTasks()
    {
        var taskService = new TaskService(_context);
        var projectService = new ProjectService(_context);
        var userId = Guid.NewGuid();
        var createProjectRequest = new CreateProjectRequest() { Name = "test project name" };
        var project = await projectService.AddProjectAsync(createProjectRequest, userId);

        await taskService.AddTaskAsync(CreateTestCreateTaskRequest(project.Id, "Task 1"));
        await taskService.AddTaskAsync(CreateTestCreateTaskRequest(project.Id, "Task 2"));
        var result = await taskService.GetAllTasksAsync(userId);

        Assert.Equal(2, result.Count);
    }

    [Fact]
    public async Task GetAllTasks_TwoTasksFromDifferentUsers_ReturnsOneTask()
    {
        var taskService = new TaskService(_context);
        var projectService = new ProjectService(_context);
        var userId = Guid.NewGuid();
        var createProjectRequest = new CreateProjectRequest() { Name = "test project name" };
        var project = await projectService.AddProjectAsync(createProjectRequest, userId);
        await taskService.AddTaskAsync(CreateTestCreateTaskRequest(project.Id, "Task 1"));
        await taskService.AddTaskAsync(CreateTestCreateTaskRequest(Guid.NewGuid(), "Task 2"));

        var result = await taskService.GetAllTasksAsync(userId);

        Assert.Single(result);
    }

    [Fact]
    public async Task GetTasksByProjectId_ValidProjectId_ReturnsTasks()
    {
        var taskService = new TaskService(_context);
        var projectService = new ProjectService(_context);
        var userId = Guid.NewGuid();
        var createProjectRequest = new CreateProjectRequest() { Name = "test project name" };
        var project = await projectService.AddProjectAsync(createProjectRequest, userId);
        await taskService.AddTaskAsync(CreateTestCreateTaskRequest(project.Id, "Task 1"));
        await taskService.AddTaskAsync(CreateTestCreateTaskRequest(project.Id, "Task 2"));

        var result = await taskService.GetTasksByProjectIdAsync(project.Id, userId);

        Assert.Equal(2, result.Count);
    }

    [Fact]
    public async Task AddTask_HasProject_ShouldPersistToDatabase()
    {
        var taskService = new TaskService(_context);
        var projectService = new ProjectService(_context);

        var createProjectRequest = new CreateProjectRequest() { Name = "test project name" };
        var project = await projectService.AddProjectAsync(createProjectRequest, Guid.NewGuid());
        await taskService.AddTaskAsync(CreateTestCreateTaskRequest(project.Id));
        var taskItemsFromDb = await _context.TaskItems.FirstOrDefaultAsync(t => t.Name == defaultTaskName);

        Assert.NotNull(taskItemsFromDb);
        Assert.Equal(defaultTaskName, taskItemsFromDb.Name);
    }

    [Fact]
    public async Task AddTask_HasProject_ShouldReturnCreatedTask()
    {
        var taskService = new TaskService(_context);
        var projectService = new ProjectService(_context);
        var createProjectRequest = new CreateProjectRequest() { Name = "test project name" };
        var project = await projectService.AddProjectAsync(createProjectRequest, Guid.NewGuid());
        var createdTask = await taskService.AddTaskAsync(CreateTestCreateTaskRequest(project.Id));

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
