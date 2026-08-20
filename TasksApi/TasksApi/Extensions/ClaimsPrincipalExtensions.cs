using System.Security.Claims;

namespace TasksApi.Extensions;

public static class ClaimsPrincipalExtensions
{
    public static Guid GetUserId(this ClaimsPrincipal user)
    {
        var claim = user.FindFirstValue(ClaimTypes.NameIdentifier);
        if (!Guid.TryParse(claim, out var userId))
        {
            throw new InvalidOperationException("User is missing a valid NameIdentifier claim.");
        }
        return userId;
    }
}