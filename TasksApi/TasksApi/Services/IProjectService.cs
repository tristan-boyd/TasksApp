using TasksApi.Models;

namespace TasksApi.Services;

public interface IProjectService
{
    Task<List<Project>> GetAllProjectsAsync();
    Task<Project?> GetProjectByIdAsync(Guid projectId);
    Task<Project> AddProjectAsync(CreateProjectRequest createProjectRequest, Guid userId);
}