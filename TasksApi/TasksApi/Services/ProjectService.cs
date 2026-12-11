using TasksApi.Data;
using TasksApi.Models;
using Microsoft.EntityFrameworkCore;

namespace TasksApi.Services;

public class ProjectService(AppDbContext context) : IProjectService
{
    private readonly AppDbContext _context = context;

    public async Task<List<ProjectResponse>> GetAllProjectsAsync(Guid userId)
    {
        return await _context.Projects.Where(p => p.UserId == userId).Select(ProjectMappings.SelectAsResponse).ToListAsync();
    }

    public async Task<ProjectResponse?> GetProjectByIdAsync(Guid projectId, Guid userId)
    {
        return await _context.Projects.Where(p => p.Id == projectId && p.UserId == userId).Select(ProjectMappings.SelectAsResponse)
        .FirstOrDefaultAsync();
    }

    public async Task<ProjectResponse> AddProjectAsync(CreateProjectRequest createProjectRequest, Guid userId)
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
        return project.ToResponse();
    }

    public async Task<ProjectResponse?> UpdateProjectAsync(Guid projectId, UpdateProjectRequest updatedProject, Guid userId)
    {
        var existing = await _context.Projects.FirstOrDefaultAsync(p => p.Id == projectId && p.UserId == userId);
        // Todo: log warning
        if (existing == null) return null;

        existing.Name = updatedProject.Name;
        existing.Description = updatedProject.Description;
        await _context.SaveChangesAsync();
        return existing.ToResponse();
    }

    public async Task<bool> DeleteProjectAsync(Guid projectId, Guid userId)
    {
        var deleted = await _context.Projects
            .Where(p => p.Id == projectId && p.UserId == userId)
            .ExecuteDeleteAsync();
        return deleted > 0;
    }
}