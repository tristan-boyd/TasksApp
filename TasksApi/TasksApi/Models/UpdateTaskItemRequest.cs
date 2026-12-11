namespace TasksApi.Models;

public class UpdateTaskItemRequest
{
    public string Name { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public TaskItemStatus Status { get; set; }
    public int? Order { get; set; }

}