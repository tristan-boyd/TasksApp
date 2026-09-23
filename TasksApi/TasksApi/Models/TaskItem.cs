using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
namespace TasksApi.Models;

public class TaskItem
{
    [Key]
    public Guid Id { get; set; } = new Guid();
    public string Name { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }
    public Guid ProjectId { get; set; }
    [JsonIgnore]
    public Project Project { get; set; } = null!;
    public TaskItemStatus Status { get; set; } = TaskItemStatus.Backlog;
    public int? Order { get; set; }
}
