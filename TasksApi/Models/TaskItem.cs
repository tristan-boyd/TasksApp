using System.ComponentModel.DataAnnotations;

namespace TasksApi.Models;

public class TaskItem
{
    [Key]
    public Guid Id { get; set; } = new Guid();
    public string? Name { get; set; }
    public string? Description { get; set; }
    public bool IsComplete { get; set; }
    public DateTime CreatedAt { get; set; }
}
