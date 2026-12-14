using TasksApi.Data;
using TasksApi.Models;
using Microsoft.EntityFrameworkCore;

namespace TasksApi.Services;

public class TaskService(AppDbContext context) : ITaskService
{
    private readonly AppDbContext _context = context;

    public async Task<List<TaskItemResponse>> GetAllTasksAsync(Guid userId)
    {
        return await _context.TaskItems
        .Where(t => t.Project.UserId == userId).Select(TaskItemMappings.SelectAsResponse)
        .ToListAsync();
    }

    public async Task<List<TaskItemResponse>> GetTasksByProjectIdAsync(Guid projectId, Guid userId)
    {
        return await _context.TaskItems.Where(t => t.ProjectId == projectId && t.Project.UserId == userId).Select(TaskItemMappings.SelectAsResponse).ToListAsync();
    }

    public async Task<TaskItemResponse> AddTaskAsync(CreateTaskItemRequest task)
    {
        if (task.ProjectId == Guid.Empty)
        {
            throw new ArgumentException("New tasks must include a valid Project ID");
        }
        var taskItem = new TaskItem
        {
            Id = Guid.NewGuid(),
            Name = task.Name,
            Description = task.Description,
            ProjectId = task.ProjectId,
            CreatedAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow
        };
        _context.TaskItems.Add(taskItem);
        await _context.SaveChangesAsync();
        return taskItem.ToResponse();
    }

    public async Task<TaskItemResponse?> UpdateTaskAsync(Guid taskId, UpdateTaskItemRequest updatedTask, Guid userId)
    {
        var existing = await _context.TaskItems.FirstOrDefaultAsync(t => t.Id == taskId && t.Project.UserId == userId);
        // Todo: log warning
        if (existing == null) return null;

        existing.Name = updatedTask.Name;
        existing.Description = updatedTask.Description;
        existing.UpdatedAt = DateTime.UtcNow;
        existing.Status = updatedTask.Status;
        existing.Order = updatedTask.Order;
        await _context.SaveChangesAsync();
        return existing.ToResponse();
    }

    public async Task<bool> DeleteTaskAsync(Guid taskId, Guid userId)
    {
        var deleted = await _context.TaskItems
            .Where(t => t.Id == taskId && t.Project.UserId == userId)
            .ExecuteDeleteAsync();
        return deleted > 0;
    }
}