using TasksApi.Data;
using TasksApi.Models;
using Microsoft.EntityFrameworkCore;

namespace TasksApi.Services;

public class ProjectService(AppDbContext context) : IProjectService
{
    private readonly AppDbContext _context = context;

    public async Task<List<Project>> GetAllProjectsAsync(Guid userId)
    {
        return await _context.Projects.Where(p => p.UserId == userId).ToListAsync();
    }

    public async Task<Project?> GetProjectByIdAsync(Guid projectId, Guid userId)
    {
        return await _context.Projects.FirstOrDefaultAsync(p => p.Id == projectId && p.UserId == userId);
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