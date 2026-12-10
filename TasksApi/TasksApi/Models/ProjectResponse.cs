namespace TasksApi.Models;

public record ProjectResponse(Guid Id, string Name, string Description, DateTime CreatedAt);