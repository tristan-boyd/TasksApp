namespace TasksApi.Models;

// Suppressing as values never serialized as ints (see JsonStringEnumConverter + HasConversion<string>)
#pragma warning disable RCS1161 // Enum should declare explicit values
public enum TaskItemStatus
{
    Backlog,
    InProgress,
    Completed
}
