using Microsoft.AspNetCore.Mvc;
using TasksApi.Models;
using TasksApi.Services;

namespace TasksApi.Controllers;

[ApiController]
[Route("[controller]")]
public class TaskController(ITaskService taskService, IProjectService projectService) : ControllerBase
{



    [HttpGet]
    public async Task<IActionResult> GetTasks()
    {
        var taskList = await taskService.GetAllTasksAsync();
        return Ok(taskList);
    }

    [HttpPost]
    public async Task<IActionResult> AddTask(TaskItem task)
    {
        var project = await projectService.GetProjectByIdAsync(task.ProjectId);
        if (project == null)
        {
            return BadRequest("Invalid project ID.");
        }
        task.Project = project;
        await taskService.AddTaskAsync(task);
        return Ok();
    }
}