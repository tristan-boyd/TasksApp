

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

    [HttpPost]
    public async Task<IActionResult> AddProject(CreateProjectRequest project)
    {
        var createdProject = await projectService.AddProjectAsync(project);
        return Ok(createdProject);
    }
}