using System.Linq.Expressions;
using TasksApi.Models;

namespace TasksApi.Services;

public static class TaskItemMappings
{
    public static readonly Expression<Func<TaskItem, TaskItemResponse>> SelectAsResponse =
        ti => new TaskItemResponse(ti.Id, ti.Name, ti.Description, ti.CreatedAt, ti.UpdatedAt, ti.ProjectId, ti.Status, ti.Order);

    private static readonly Func<TaskItem, TaskItemResponse> mapToResponse = SelectAsResponse.Compile();

    public static TaskItemResponse ToResponse(this TaskItem taskItem) => mapToResponse(taskItem);
}