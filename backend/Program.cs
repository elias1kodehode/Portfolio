using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();
builder.Services.AddDbContext<PortfolioDbContext>(options =>
{
    options.UseSqlite("Data Source=portfolio.db");
});

builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
    {
        policy.WithOrigins("http://localhost:5173").AllowAnyHeader().AllowAnyMethod();
    });
});

var app = builder.Build();
app.UseCors();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

//app.UseHttpsRedirection();

//GET
app.MapGet("/projects", (PortfolioDbContext db) =>
{
    return Results.Ok(db.Projects.ToList());
});

app.MapGet("/projects/{id:int}", (int id, PortfolioDbContext db) =>
{
    Project? project = db.Projects.FirstOrDefault(p => p.Id == id);
    return project != null ? Results.Ok(project) : Results.NotFound();
});

//POST
app.MapPost("/projects/", (CreateProjectDto dto, PortfolioDbContext db) =>
{
    if (!string.IsNullOrWhiteSpace(dto.Name))
    {
        Project newProject = new Project(dto.Name)
        {
            Description = dto.Description,
            RepositoryUrl = dto.RepositoryUrl,
            DemoUrl = dto.DemoUrl,
        };
        db.Projects.Add(newProject);
        Console.WriteLine($"Before saving: {newProject.Id}");

        db.SaveChanges();

        Console.WriteLine($"After saving: {newProject.Id}");
        return Results.Created("/projects/" + newProject.Id, newProject);
    }
    else
    {
        return Results.BadRequest();
    }
});

//PUT
app.MapPut("/projects/{id:int}", (int id, UpdateProjectDto dto, PortfolioDbContext db) =>
{
    Project? project = db.Projects.FirstOrDefault(p => p.Id == id);
    if (project == null)
    {
        return Results.NotFound();
    }
    else if (string.IsNullOrWhiteSpace(dto.Name))
    {
        return Results.BadRequest();
    }
    project.Name = dto.Name;
    project.Description = dto.Description;
    project.RepositoryUrl = dto.RepositoryUrl;
    project.DemoUrl = dto.DemoUrl;
    db.SaveChanges();
    return Results.Ok(project);
});

app.MapDelete("/projects/{id:int}", (int id, PortfolioDbContext db) =>
{
    Project? project = db.Projects.FirstOrDefault(p => p.Id == id);
    if (project == null)
    {
        return Results.NotFound();
    }
    db.Projects.Remove(project);
    db.SaveChanges();
    return Results.NoContent();
});

app.Run();
