using TasksApi.Models;

namespace TasksApi.Services
{
    public interface IProjectService
    {
        Task<List<Project>> GetAllProjectsAsync();
        Task AddProjectAsync(Project project);
    }


}