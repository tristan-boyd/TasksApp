using TasksApi.Models;

namespace TasksApi.Services;

public interface ITaskService
{

    Task<List<TaskItem>> GetAllTasksAsync(Guid userId);
    Task<TaskItem> AddTaskAsync(CreateTaskItemRequest task);
    Task<List<TaskItem>> GetTasksByProjectIdAsync(Guid projectId, Guid userId);
    Task<TaskItem?> UpdateTaskAsync(Guid taskId, UpdateTaskItemRequest updatedTask, Guid userId);
}