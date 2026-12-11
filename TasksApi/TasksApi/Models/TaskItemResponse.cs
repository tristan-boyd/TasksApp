namespace TasksApi.Models;

public record TaskItemResponse(Guid Id, string Name, string Description, DateTime CreatedAt, DateTime UpdatedAt, Guid ProjectId, TaskItemStatus Status, int? Order);