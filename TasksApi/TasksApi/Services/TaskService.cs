using TasksApi.Data;
using TasksApi.Models;
using Microsoft.EntityFrameworkCore;

namespace TasksApi.Services;

public class TaskService(AppDbContext context) : ITaskService
{
    private readonly AppDbContext _context = context;

    public async Task<List<TaskItem>> GetAllTasksAsync()
    {
        return await _context.TaskItems.ToListAsync();
    }

    public async Task AddTaskAsync(TaskItem task)
    {
        if (task.ProjectId == Guid.Empty)
        {
            throw new ArgumentException("New tasks must include a valid Project ID");
        }
        _context.TaskItems.Add(task);
        await _context.SaveChangesAsync();
    }
}