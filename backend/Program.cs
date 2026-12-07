var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

//app.UseHttpsRedirection();

app.MapGet("/hello", () =>
    {
        return "Welcome to my portfolio!";
    })
    .WithName("hello");
int nextId = 4;

Project ump = new Project(1, "UltraMegaPang")
{
    Description = "Survival game inspired by Pang",
    RepositoryUrl = "https://github.com/elias1kodehode/JSGAME/",
    DemoUrl = "https://elias1kodehode.github.io/JSGAME/",
};
Project ms = new Project(2, "Megaslap");
Project em5000 = new Project(3, "Emojimaster5000");

List<Project> projects = new List<Project> { ump, ms, em5000 };

//GET
app.MapGet("/projects", () =>
{
    return Results.Ok(projects);
});

app.MapGet("/projects/{id:int}", (int id) =>
{
    Project? project = projects.FirstOrDefault(p => p.Id == id);
    return project != null ? Results.Ok(project) : Results.NotFound();
});

//POST
app.MapPost("/projects/", (CreateProjectDto dto) =>
{
    if (!string.IsNullOrWhiteSpace(dto.Name))
    {
        Project newProject = new Project(nextId, dto.Name)
        {
            Description = dto.Description,
            RepositoryUrl = dto.RepositoryUrl,
            DemoUrl = dto.DemoUrl,
        };
        projects.Add(newProject);
        nextId++;
        return Results.Created("/projects/" + newProject.Id, newProject);
    }
    else
    {
        return Results.BadRequest();
    }
});

//PUT
app.MapPut("/projects/{id:int}", (int id, UpdateProjectDto dto) =>
{
    Project? project = projects.FirstOrDefault(p => p.Id == id);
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
    return Results.Ok(project);
});

app.MapDelete("/projects/{id:int}", (int id) =>
{
    Project? project = projects.FirstOrDefault(p => p.Id == id);
    if (project == null)
    {
        return Results.NotFound();
    }
    projects.Remove(project);
    return Results.NoContent();
});

app.Run();
