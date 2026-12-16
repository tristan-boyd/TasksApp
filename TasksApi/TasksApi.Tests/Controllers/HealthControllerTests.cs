using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using TasksApi.Controllers;
using TasksApi.Data;

namespace TasksApi.Tests.Controllers;

public class HealthControllerTests : IDisposable
{
    private readonly SqliteConnection _connection;
    private readonly AppDbContext _context;

    public HealthControllerTests()
    {
        _connection = new SqliteConnection("DataSource=:memory:");
        _connection.Open();
        var options = new DbContextOptionsBuilder<AppDbContext>()
            .UseSqlite(_connection)
            .Options;
        _context = new AppDbContext(options);
    }

    public void Dispose()
    {
        _context.Dispose();
        _connection.Dispose();
        GC.SuppressFinalize(this);
    }

    [Fact]
    public void Get_ReturnsOkResult()
    {
        var controller = new HealthController(_context);

        var result = controller.Get();

        Assert.IsType<OkObjectResult>(result);
    }

    [Fact]
    public async Task Ready_DatabaseReachable_ReturnsOkResult()
    {
        var controller = new HealthController(_context);

        var result = await controller.Ready(CancellationToken.None);

        Assert.IsType<OkObjectResult>(result);
    }

    [Fact]
    public async Task Ready_DatabaseUnreachable_Returns503()
    {
        var options = new DbContextOptionsBuilder<AppDbContext>()
            .UseSqlite("DataSource=/nonexistent-dir/db.sqlite;Mode=ReadOnly")
            .Options;
        using var unreachableContext = new AppDbContext(options);
        var controller = new HealthController(unreachableContext);

        var result = await controller.Ready(CancellationToken.None);

        var objectResult = Assert.IsType<ObjectResult>(result);
        Assert.Equal(StatusCodes.Status503ServiceUnavailable, objectResult.StatusCode);
    }
}
