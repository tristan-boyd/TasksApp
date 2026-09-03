using Microsoft.AspNetCore.Antiforgery;

namespace TasksApi.Infrastructure.Security;

public class CsrfValidationMiddleware(IAntiforgery antiforgery) : IMiddleware
{
    private static readonly string[] TokenIssuingPaths = ["/Auth/register", "/Auth/login"];

    public async Task InvokeAsync(HttpContext context, RequestDelegate next)
    {
        var isTokenIssuing = TokenIssuingPaths.Any(path => context.Request.Path.StartsWithSegments(path));
        var isUnsafeMethod = HttpMethods.IsPost(context.Request.Method)
            || HttpMethods.IsPut(context.Request.Method)
            || HttpMethods.IsDelete(context.Request.Method);

        if (!isTokenIssuing && isUnsafeMethod)
        {
            try
            {
                await antiforgery.ValidateRequestAsync(context);
            }
            catch (AntiforgeryValidationException)
            {
                context.Response.StatusCode = StatusCodes.Status400BadRequest;
                return;
            }
        }

        await next(context);
    }
}
