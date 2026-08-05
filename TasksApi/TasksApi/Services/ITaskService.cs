using TasksApi.Models;

namespace TasksApi.Services;

public interface ITaskService
{

    Task<List<TaskItem>> GetAllTasksAsync();
    Task<TaskItem> AddTaskAsync(CreateTaskItemRequest task);
    Task<List<TaskItem>> GetTasksByProjectIdAsync(Guid projectId);
}