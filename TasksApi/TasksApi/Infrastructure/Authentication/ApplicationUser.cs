using Microsoft.AspNetCore.Identity;

namespace TasksApi.Infrastructure.Authentication;

public class ApplicationUser : IdentityUser<Guid>
{ }