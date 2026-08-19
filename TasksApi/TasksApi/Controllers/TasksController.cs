using Microsoft.AspNetCore.Mvc;
using TasksApi.Models;
using TasksApi.Services;

namespace TasksApi.Controllers;

[ApiController]
[Route("[controller]")]
public class TasksController(ITaskService taskService, IProjectService projectService) : ControllerBase
{



    [HttpGet]
    public async Task<IActionResult> GetTasks()
    {
        var taskList = await taskService.GetAllTasksAsync();
        return Ok(taskList);
    }

    [HttpPost]
    public async Task<IActionResult> AddTask(CreateTaskItemRequest task)
    {
        var project = await projectService.GetProjectByIdAsync(task.ProjectId, Guid.NewGuid());
        if (project == null)
        {
            return BadRequest("Invalid project ID.");
        }
        var createdTask = await taskService.AddTaskAsync(task);
        return Ok(createdTask);
    }
}