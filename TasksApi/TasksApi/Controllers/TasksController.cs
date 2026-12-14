using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TasksApi.Extensions;
using TasksApi.Models;
using TasksApi.Services;

namespace TasksApi.Controllers;

[Authorize]
[ApiController]
[Route("api/[controller]")]
public class TasksController(ITaskService taskService, IProjectService projectService) : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> GetTasks()
    {
        var taskList = await taskService.GetAllTasksAsync(User.GetUserId());
        return Ok(taskList);
    }

    [HttpPost]
    public async Task<IActionResult> AddTask(CreateTaskItemRequest task)
    {
        var project = await projectService.GetProjectByIdAsync(task.ProjectId, User.GetUserId());
        if (project == null)
        {
            return BadRequest("Invalid project ID.");
        }
        var createdTask = await taskService.AddTaskAsync(task);
        return Ok(createdTask);
    }

    [HttpPut("{taskId}")]
    public async Task<IActionResult> UpdateTask(Guid taskId, UpdateTaskItemRequest updatedTaskRequest)
    {
        var updatedTask = await taskService.UpdateTaskAsync(taskId, updatedTaskRequest, User.GetUserId());
        if (updatedTask == null) return NotFound();
        return Ok(updatedTask);
    }

    [HttpDelete("{taskId}")]
    public async Task<IActionResult> DeleteTask(Guid taskId)
    {
        var deleted = await taskService.DeleteTaskAsync(taskId, User.GetUserId());
        return deleted ? NoContent() : NotFound();
    }
}