

using Microsoft.AspNetCore.Mvc;
using TasksApi.Models;
using TasksApi.Services;

namespace TasksApi.Controllers;

[ApiController]
[Route("[controller]")]
public class ProjectController(IProjectService projectService) : ControllerBase
{

    [HttpGet]
    public async Task<IActionResult> GetProjects()
    {
        var projectList = await projectService.GetAllProjectsAsync();
        return Ok(projectList);
    }

    [HttpPost]
    public async Task<IActionResult> AddProject(Project project)
    {
        await projectService.AddProjectAsync(project);
        return Ok();
    }
}