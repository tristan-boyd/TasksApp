using TasksApi.Models;

namespace TasksApi.Services;

public interface ITaskService
{

    Task<List<TaskItem>> GetAllTasksAsync();
    Task AddTaskAsync(TaskItem task);
}