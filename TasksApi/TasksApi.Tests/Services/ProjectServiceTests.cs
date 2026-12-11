using Microsoft.Data.Sqlite;
using TasksApi.Data;
using TasksApi.Services;
using TasksApi.Models;
using Microsoft.EntityFrameworkCore;

namespace TasksApi.Tests.Services;

public class ProjectServiceTests : IDisposable
{
    private readonly SqliteConnection _connection;
    private readonly AppDbContext _context;

    public ProjectServiceTests()
    {
        _connection = new SqliteConnection("DataSource=:memory:");
        _connection.Open();

        var options = new DbContextOptionsBuilder<AppDbContext>()
            .UseSqlite(_connection)
            .Options;

        _context = new AppDbContext(options);
        _context.Database.EnsureCreated();
    }

    public void Dispose()
    {
        _context.Dispose();
        _connection.Dispose();
        GC.SuppressFinalize(this);
    }

    private const string defaultProjectName = "Default test project name";
    private static CreateProjectRequest CreateTestProjectRequest(string name = defaultProjectName)
    {
        return new CreateProjectRequest
        {
            Name = name,
        };
    }

    private async Task<Guid> CreateUserAsync()
    {
        var user = new ApplicationUser
        {
            Id = Guid.NewGuid(),
            UserName = $"user-{Guid.NewGuid()}",
        };
        _context.Users.Add(user);
        await _context.SaveChangesAsync();
        return user.Id;
    }

    [Fact]
    public async Task GetAllProjects_NoProjects_ReturnsEmptyList()
    {
        var projectService = new ProjectService(_context);

        var result = await projectService.GetAllProjectsAsync(Guid.NewGuid());

        Assert.Empty(result);
    }

    [Fact]
    public async Task GetAllProjects_TwoProjects_ReturnsTwoProjects()
    {
        var projectService = new ProjectService(_context);
        var userId = await CreateUserAsync();
        await projectService.AddProjectAsync(CreateTestProjectRequest("Project 1"), userId);
        await projectService.AddProjectAsync(CreateTestProjectRequest("Project 2"), userId);
        var result = await projectService.GetAllProjectsAsync(userId);

        Assert.Equal(2, result.Count);
    }

    [Fact]
    public async Task GetAllProjects_OneProjectByUserOneNot_ReturnsUserProject()
    {
        var projectService = new ProjectService(_context);
        var projectName = "correct project name";
        var userId = await CreateUserAsync();
        await projectService.AddProjectAsync(CreateTestProjectRequest(projectName), userId);
        await projectService.AddProjectAsync(CreateTestProjectRequest("incorrect project name"), await CreateUserAsync());
        var result = await projectService.GetAllProjectsAsync(userId);

        Assert.Single(result);
        Assert.Equal(projectName, result.FirstOrDefault()?.Name);
    }

    [Fact]
    public async Task GetProjectById_ExistingProject_ReturnsProject()
    {
        var projectService = new ProjectService(_context);
        var createProjectRequest = CreateTestProjectRequest();
        var userId = await CreateUserAsync();

        var createdProject = await projectService.AddProjectAsync(createProjectRequest, userId);
        var result = await projectService.GetProjectByIdAsync(createdProject.Id, userId);

        Assert.NotNull(result);
        Assert.Equal(createdProject.Id, result.Id);
    }

    [Fact]
    public async Task GetProjectById_ExistingProjectByOtherUser_ReturnsNull()
    {
        var projectService = new ProjectService(_context);
        var createProjectRequest = CreateTestProjectRequest();
        var userId = await CreateUserAsync();

        var createdProject = await projectService.AddProjectAsync(createProjectRequest, await CreateUserAsync());
        var result = await projectService.GetProjectByIdAsync(createdProject.Id, userId);

        Assert.Null(result);
    }

    [Fact]
    public async Task GetProjectById_NonExistingProject_ReturnsNull()
    {
        var projectService = new ProjectService(_context);
        var nonExistingProjectId = Guid.NewGuid();

        var result = await projectService.GetProjectByIdAsync(nonExistingProjectId, await CreateUserAsync());

        Assert.Null(result);
    }

    [Fact]
    public async Task AddProject_ShouldPersistToDatabase()
    {
        var projectService = new ProjectService(_context);
        await projectService.AddProjectAsync(CreateTestProjectRequest(), await CreateUserAsync());

        var projectItemsFromDb = await _context.Projects.FirstOrDefaultAsync(p => p.Name == defaultProjectName);

        Assert.NotNull(projectItemsFromDb);
        Assert.Equal(defaultProjectName, projectItemsFromDb.Name);
    }

    [Fact]
    public async Task AddProject_ShouldReturnCreatedProject()
    {
        var projectService = new ProjectService(_context);
        var createProjectRequest = CreateTestProjectRequest();
        var userId = await CreateUserAsync();

        var createdProject = await projectService.AddProjectAsync(createProjectRequest, userId);

        Assert.NotNull(await projectService.GetProjectByIdAsync(createdProject.Id, userId));
        Assert.Null(await projectService.GetProjectByIdAsync(createdProject.Id, await CreateUserAsync()));
        Assert.NotNull(createdProject);
        Assert.Equal(createProjectRequest.Name, createdProject.Name);
        Assert.NotEqual(Guid.Empty, createdProject.Id);
        Assert.NotEqual(default, createdProject.CreatedAt);
    }
}