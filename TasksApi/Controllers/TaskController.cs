using Microsoft.AspNetCore.Mvc;
using TasksApi.Models;
using TasksApi.Services;

namespace TasksApi.Controllers;

[ApiController]
[Route("[controller]")]
public class TaskController(TaskService taskService) : ControllerBase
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
        await taskService.AddTaskAsync(task);
        return Ok();
    }
}