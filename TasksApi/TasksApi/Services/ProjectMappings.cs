using System.Linq.Expressions;
using TasksApi.Models;

namespace TasksApi.Services;

public static class ProjectMappings
{
    public static readonly Expression<Func<Project, ProjectResponse>> SelectAsResponse =
        project => new ProjectResponse(project.Id, project.Name, project.Description, project.CreatedAt);

    private static readonly Func<Project, ProjectResponse> mapToResponse = SelectAsResponse.Compile();

    public static ProjectResponse ToResponse(this Project project) => mapToResponse(project);
}