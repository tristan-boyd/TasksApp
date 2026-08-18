namespace TasksApi.Models;

public class Project
{
    public Guid Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public List<TaskItem> TaskItems { get; set; } = [];
    public DateTime CreatedAt { get; set; }
    public Guid UserId { get; set; }
    public ApplicationUser ApplicationUser { get; set; } = null!;
}