using TasksApi.Data;
using TasksApi.Models;
using Microsoft.EntityFrameworkCore;

namespace TasksApi.Services;

public class TaskService(AppDbContext context) : ITaskService
{
    private readonly AppDbContext _context = context;

    public async Task<List<TaskItem>> GetAllTasksAsync()
    {
        return await _context.TaskItems.Include(t => t.Project).ToListAsync();
    }

    public async Task AddTaskAsync(TaskItem task)
    {
        _context.TaskItems.Add(task);
        await _context.SaveChangesAsync();
    }
}