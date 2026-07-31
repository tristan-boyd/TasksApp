using Microsoft.AspNetCore.Mvc;
using TasksApi.Models;
using TasksApi.Services;

namespace TasksApi.Controllers;

[ApiController]
[Route("[controller]")]
public class TaskController(ITaskService _taskService) : ControllerBase
{



    [HttpGet]
    public async Task<IActionResult> GetTasks()
    {
        var taskList = await _taskService.GetAllTasksAsync();
        return Ok(taskList);
    }

    [HttpPost]
    public async Task<IActionResult> AddTask(TaskItem task)
    {
        await _taskService.AddTaskAsync(task);
        return Ok();
    }
}