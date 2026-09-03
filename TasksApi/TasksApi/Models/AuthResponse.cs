namespace TasksApi.Models;

public class AuthResponse
{
    public UserResponse UserResponse { get; set; } = new();
    public string CsrfToken { get; set; } = string.Empty;
}