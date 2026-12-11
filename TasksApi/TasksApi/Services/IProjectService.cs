using TasksApi.Models;

namespace TasksApi.Services;

public interface IProjectService
{
    Task<List<ProjectResponse>> GetAllProjectsAsync(Guid userId);
    Task<ProjectResponse?> GetProjectByIdAsync(Guid projectId, Guid userId);
    Task<ProjectResponse> AddProjectAsync(CreateProjectRequest createProjectRequest, Guid userId);
    Task<ProjectResponse?> UpdateProjectAsync(Guid projectId, UpdateProjectRequest updatedProject, Guid userId);
    Task<bool> DeleteProjectAsync(Guid projectId, Guid userId);

}