

using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TasksApi.Models;
using TasksApi.Services;

namespace TasksApi.Controllers;

[Authorize]
[ApiController]
[Route("[controller]")]
public class ProjectsController(IProjectService projectService, ITaskService taskService) : ControllerBase
{

    [HttpGet]
    public async Task<IActionResult> GetProjects()
    {
        var projectList = await projectService.GetAllProjectsAsync();
        return Ok(projectList);
    }

    [HttpGet("{projectId}")]
    public async Task<IActionResult> GetProjectById(Guid projectId)
    {
        var project = await projectService.GetProjectByIdAsync(projectId);
        if (project == null)
        {
            return NotFound();
        }
        return Ok(project);
    }
    [HttpGet("{projectId}/tasks")]
    public async Task<IActionResult> GetTasksByProjectId(Guid projectId)
    {
        var tasks = await taskService.GetTasksByProjectIdAsync(projectId);
        return Ok(tasks);
    }

    [HttpPost]
    public async Task<IActionResult> AddProject(CreateProjectRequest project)
    {
        if (string.IsNullOrWhiteSpace(project.Name))
        {
            return BadRequest("Project name is required.");
        }
        var userId = Guid.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
        var createdProject = await projectService.AddProjectAsync(project, userId);
        return Ok(createdProject);
    }
}