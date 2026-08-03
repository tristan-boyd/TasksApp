using TasksApi.Controllers;
using Moq;
using Microsoft.AspNetCore.Mvc;
using TasksApi.Services;
using TasksApi.Models;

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

        [Fact]
        public async Task GetProjects_TaskServiceThrowsException_ThrowsException()
        {
            var _projectService = new Mock<IProjectService>();
            _projectService.Setup(service => service.GetAllProjectsAsync()).ThrowsAsync(new Exception());
            var controller = new ProjectController(_projectService.Object);

            await Assert.ThrowsAsync<Exception>(controller.GetProjects);
        }

        [Fact]
        public async Task GetProjectById_ExistingProject_ReturnsOkResult()
        {
            var mockProjectService = new Mock<IProjectService>();
            var controller = new ProjectController(mockProjectService.Object);
            var projectId = Guid.NewGuid();
            var project = new Project { Id = projectId };
            mockProjectService.Setup(service => service.GetProjectByIdAsync(projectId)).ReturnsAsync(project);

            var result = await controller.GetProjectById(projectId);

            Assert.IsType<OkObjectResult>(result);
        }

        [Fact]
        public async Task GetProjectById_NonExistingProject_ReturnsNotFound()
        {
            var mockProjectService = new Mock<IProjectService>();
            var controller = new ProjectController(mockProjectService.Object);
            var projectId = Guid.NewGuid();
            mockProjectService.Setup(service => service.GetProjectByIdAsync(projectId)).ReturnsAsync((Project?)null);

            var result = await controller.GetProjectById(projectId);

            Assert.IsType<NotFoundResult>(result);
        }

        [Fact]
        public async Task AddProject_ReturnsOkResult()
        {
            var mockProjectService = new Mock<IProjectService>();
            var controller = new ProjectController(mockProjectService.Object);
            mockProjectService.Setup(service => service.AddProjectAsync(It.IsAny<Project>())).Returns(Task.CompletedTask);

            var result = await controller.AddProject(new Project());

            Assert.IsType<OkResult>(result);
        }
    }
}