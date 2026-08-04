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
            Description = "Default test project description"
        };
    }

    [Fact]
    public async Task GetAllProjects_NoProjects_ReturnsEmptyList()
    {
        var projectService = new ProjectService(_context);

        var result = await projectService.GetAllProjectsAsync();

        Assert.Empty(result);
    }

    [Fact]
    public async Task GetAllProjects_TwoProjects_ReturnsTwoProjects()
    {
        var projectService = new ProjectService(_context);
        await projectService.AddProjectAsync(CreateTestProjectRequest("Project 1"));
        await projectService.AddProjectAsync(CreateTestProjectRequest("Project 2"));
        var result = await projectService.GetAllProjectsAsync();

        Assert.Equal(2, result.Count);
    }

    [Fact]
    public async Task GetProjectById_ExistingProject_ReturnsProject()
    {
        var projectService = new ProjectService(_context);
        var createProjectRequest = CreateTestProjectRequest();

        var createdProject = await projectService.AddProjectAsync(createProjectRequest);
        var result = await projectService.GetProjectByIdAsync(createdProject.Id);

        Assert.NotNull(result);
        Assert.Equal(createdProject.Id, result.Id);
    }

    [Fact]
    public async Task GetProjectById_NonExistingProject_ReturnsNull()
    {
        var projectService = new ProjectService(_context);
        var nonExistingProjectId = Guid.NewGuid();

        var result = await projectService.GetProjectByIdAsync(nonExistingProjectId);

        Assert.Null(result);
    }

    [Fact]
    public async Task AddProject_ShouldPersistToDatabase()
    {
        var projectService = new ProjectService(_context);
        await projectService.AddProjectAsync(CreateTestProjectRequest());
        var projectItemsFromDb = await _context.Projects.FirstOrDefaultAsync(p => p.Name == defaultProjectName);

        Assert.NotNull(projectItemsFromDb);
        Assert.Equal(defaultProjectName, projectItemsFromDb.Name);
    }

    [Fact]
    public async Task AddProject_ShouldReturnCreatedProject()
    {
        var projectService = new ProjectService(_context);
        var createProjectRequest = CreateTestProjectRequest();
        var createdProject = await projectService.AddProjectAsync(createProjectRequest);

        Assert.NotNull(createdProject);
        Assert.Equal(createProjectRequest.Name, createdProject.Name);
        Assert.Equal(createProjectRequest.Description, createdProject.Description);
        Assert.NotEqual(Guid.Empty, createdProject.Id);
        Assert.NotEqual(default, createdProject.CreatedAt);
    }
}