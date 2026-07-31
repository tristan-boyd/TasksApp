

using Microsoft.AspNetCore.Mvc;

namespace TasksApi.Controllers;

[ApiController]
[Route("[controller]")]
public class ProjectController : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> GetProjects()
    {
        return Ok();
    }
}