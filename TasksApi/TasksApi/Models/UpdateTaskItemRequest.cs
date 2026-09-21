namespace TasksApi.Models;

public class UpdateTaskItemRequest
{
  public Guid Id { get; set; }
  public string Name { get; set; } = string.Empty;
  public string Description { get; set; } = string.Empty;
  public bool IsComplete { get; set; }
  public TaskItemStatus Status { get; set; }

}