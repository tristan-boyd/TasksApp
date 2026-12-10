using Microsoft.EntityFrameworkCore;
using TasksApi.Data;
using TasksApi.Services;
using TasksApi.Models;

namespace TasksApi.Tests.Services;

public class ProjectServiceTests
{
    private readonly AppDbContext _context;

    public ProjectServiceTests()
    {
        // Guid ensures a completely isolated database per test method
        var options = new DbContextOptionsBuilder<AppDbContext>()
            .UseInMemoryDatabase(databaseName: Guid.NewGuid().ToString())
            .Options;

        _context = new AppDbContext(options);
        _context.Database.EnsureCreated();
    }

    private const string defaultProjectName = "Default test project name";
    private static CreateProjectRequest CreateTestProjectRequest(string name = defaultProjectName)
    {
        return new CreateProjectRequest
        {
            Name = name,
        };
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
        var userId = Guid.NewGuid();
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
        var userId = Guid.NewGuid();
        await projectService.AddProjectAsync(CreateTestProjectRequest(projectName), userId);
        await projectService.AddProjectAsync(CreateTestProjectRequest("incorrect project name"), Guid.NewGuid());
        var result = await projectService.GetAllProjectsAsync(userId);

        Assert.Single(result);
        Assert.Equal(projectName, result.FirstOrDefault()?.Name);
    }

    [Fact]
    public async Task GetProjectById_ExistingProject_ReturnsProject()
    {
        var projectService = new ProjectService(_context);
        var createProjectRequest = CreateTestProjectRequest();
        var userId = Guid.NewGuid();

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
        var userId = Guid.NewGuid();

        var createdProject = await projectService.AddProjectAsync(createProjectRequest, Guid.NewGuid());
        var result = await projectService.GetProjectByIdAsync(createdProject.Id, userId);

        Assert.Null(result);
    }

    [Fact]
    public async Task GetProjectById_NonExistingProject_ReturnsNull()
    {
        var projectService = new ProjectService(_context);
        var nonExistingProjectId = Guid.NewGuid();

        var result = await projectService.GetProjectByIdAsync(nonExistingProjectId, Guid.NewGuid());

        Assert.Null(result);
    }

    [Fact]
    public async Task AddProject_ShouldPersistToDatabase()
    {
        var projectService = new ProjectService(_context);
        await projectService.AddProjectAsync(CreateTestProjectRequest(), Guid.NewGuid());

        var projectItemsFromDb = await _context.Projects.FirstOrDefaultAsync(p => p.Name == defaultProjectName);

        Assert.NotNull(projectItemsFromDb);
        Assert.Equal(defaultProjectName, projectItemsFromDb.Name);
    }

    [Fact]
    public async Task AddProject_ShouldReturnCreatedProject()
    {
        var projectService = new ProjectService(_context);
        var createProjectRequest = CreateTestProjectRequest();
        var userId = Guid.NewGuid();

        var createdProject = await projectService.AddProjectAsync(createProjectRequest, userId);

        Assert.NotNull(await projectService.GetProjectByIdAsync(createdProject.Id, userId));
        Assert.Null(await projectService.GetProjectByIdAsync(createdProject.Id, Guid.NewGuid()));
        Assert.NotNull(createdProject);
        Assert.Equal(createProjectRequest.Name, createdProject.Name);
        Assert.NotEqual(Guid.Empty, createdProject.Id);
        Assert.NotEqual(default, createdProject.CreatedAt);
    }
}