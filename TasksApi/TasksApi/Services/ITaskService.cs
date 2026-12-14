using TasksApi.Models;

namespace TasksApi.Services;

public interface ITaskService
{

    Task<List<TaskItemResponse>> GetAllTasksAsync(Guid userId);
    Task<TaskItemResponse> AddTaskAsync(CreateTaskItemRequest task);
    Task<List<TaskItemResponse>> GetTasksByProjectIdAsync(Guid projectId, Guid userId);
    Task<TaskItemResponse?> UpdateTaskAsync(Guid taskId, UpdateTaskItemRequest updatedTask, Guid userId);
    Task<bool> DeleteTaskAsync(Guid taskId, Guid userId);
}