using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
namespace TasksApi.Models;

public class TaskItem
{
    [Key]
    public Guid Id { get; set; } = new Guid();
    public string Name { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public bool IsComplete { get; set; }
    public DateTime CreatedAt { get; set; }
    public Guid ProjectId { get; set; }
    [JsonIgnore]
    public Project Project { get; set; } = null!;
    public TaskItemStatus Status { get; set; } = TaskItemStatus.Backlog;
}
