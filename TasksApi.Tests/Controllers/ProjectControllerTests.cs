using TasksApi.Controllers;
using Moq;
using Microsoft.AspNetCore.Mvc;

namespace TasksApi.Tests.Controllers
{
    public class ProjectControllerTests
    {
        [Fact]
        public async Task GetProjects_ReturnsOkResult()
        {
            // Arrange
            var controller = new ProjectController();

            // Act
            var result = await controller.GetProjects();

            // Assert
            Assert.IsType<OkResult>(result);
        }
    }
}