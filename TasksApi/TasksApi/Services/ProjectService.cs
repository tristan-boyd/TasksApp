using TasksApi.Data;
using TasksApi.Models;
using Microsoft.EntityFrameworkCore;

namespace TasksApi.Services;

public class ProjectService(AppDbContext context) : IProjectService
{
    private readonly AppDbContext _context = context;

    public async Task<List<Project>> GetAllProjectsAsync()
    {
        return await _context.Projects.ToListAsync();
    }

    public async Task<Project?> GetProjectByIdAsync(Guid projectId)
    {
        return await _context.Projects.FindAsync(projectId);
    }

    public async Task<Project> AddProjectAsync(CreateProjectRequest createProjectRequest, Guid userId)
    {
        var project = new Project
        {
            Name = createProjectRequest.Name,
            Description = string.Empty,
            Id = Guid.NewGuid(),
            CreatedAt = DateTime.UtcNow,
            UserId = userId
        };
        _context.Projects.Add(project);
        await _context.SaveChangesAsync();
        return project;
    }
}