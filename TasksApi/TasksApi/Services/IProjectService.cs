using TasksApi.Models;

namespace TasksApi.Services;

public interface IProjectService
{
    Task<List<Project>> GetAllProjectsAsync(Guid userId);
    Task<Project?> GetProjectByIdAsync(Guid projectId, Guid userId);
    Task<Project> AddProjectAsync(CreateProjectRequest createProjectRequest, Guid userId);
    Task<Project?> UpdateProjectAsync(Guid projectId, UpdateProjectRequest updatedProject, Guid userId);

}