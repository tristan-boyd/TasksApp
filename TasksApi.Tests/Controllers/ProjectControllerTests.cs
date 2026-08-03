using TasksApi.Controllers;
using Moq;
using Microsoft.AspNetCore.Mvc;
using TasksApi.Services;

namespace TasksApi.Tests.Controllers
{
    public class ProjectControllerTests
    {
        [Fact]
        public async Task GetProjects_ReturnsOkResult()
        {
            var mockProjectService = new Mock<IProjectService>();
            var controller = new ProjectController(mockProjectService.Object);
            mockProjectService.Setup(service => service.GetAllProjectsAsync()).ReturnsAsync([]);

            var result = await controller.GetProjects();

            Assert.IsType<OkObjectResult>(result);
        }
    }
}