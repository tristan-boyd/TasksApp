

using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TasksApi.Extensions;
using TasksApi.Models;
using TasksApi.Services;

namespace TasksApi.Controllers;

[Authorize]
[ApiController]
[Route("api/[controller]")]
public class ProjectsController(IProjectService projectService, ITaskService taskService) : ControllerBase
{

    [HttpGet]
    public async Task<IActionResult> GetProjects()
    {
        var projectList = await projectService.GetAllProjectsAsync(User.GetUserId());
        return Ok(projectList);
    }

    [HttpGet("{projectId}")]
    public async Task<IActionResult> GetProjectById(Guid projectId)
    {
        var project = await projectService.GetProjectByIdAsync(projectId, User.GetUserId());
        if (project == null)
        {
            return NotFound();
        }
        return Ok(project);
    }
    [HttpGet("{projectId}/tasks")]
    public async Task<IActionResult> GetTasksByProjectId(Guid projectId)
    {
        var tasks = await taskService.GetTasksByProjectIdAsync(projectId, User.GetUserId());
        return Ok(tasks);
    }

    [HttpPost]
    public async Task<IActionResult> AddProject(CreateProjectRequest project)
    {
        if (string.IsNullOrWhiteSpace(project.Name))
        {
            return BadRequest("Project name is required.");
        }
        var createdProject = await projectService.AddProjectAsync(project, User.GetUserId());
        return Ok(createdProject);
    }

    [HttpPut("{projectId}")]
    public async Task<IActionResult> UpdateTask(Guid projectId, UpdateProjectRequest updatedProjectRequest)
    {
        var updatedProject = await projectService.UpdateProjectAsync(projectId, updatedProjectRequest, User.GetUserId());
        if (updatedProject == null) return NotFound();
        return Ok(updatedProject);
    }

    [HttpDelete("{projectId}")]
    public async Task<IActionResult> DeleteProject(Guid projectId)
    {
        var deleted = await projectService.DeleteProjectAsync(projectId, User.GetUserId());
        return deleted ? NoContent() : NotFound();
    }
}