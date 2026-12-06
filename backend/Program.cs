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

app.UseHttpsRedirection();

var summaries = new[]
{
    "Freezing", "Bracing", "Chilly", "Cool", "Mild", "Warm", "Balmy", "Hot", "Sweltering", "Scorching"
};

app.MapGet("/weatherforecast", () =>
{
    var forecast =  Enumerable.Range(1, 5).Select(index =>
        new WeatherForecast
        (
            DateOnly.FromDateTime(DateTime.Now.AddDays(index)),
            Random.Shared.Next(-20, 55),
            summaries[Random.Shared.Next(summaries.Length)]
        ))
        .ToArray();
    return forecast;
})
.WithName("GetWeatherForecast");

app.MapGet("/hello", () =>
{
    return "Welcome to my portfolio!";
}).WithName("hello");
int nextId = 4;

Project ump = new Project(1, "UltraMegaPang")
{
    Description = "Survival game inspired by Pang",
    RepositoryUrl = "https://github.com/elias1kodehode/JSGAME/",
    DemoUrl = "https://elias1kodehode.github.io/JSGAME/"
};
Project ms = new Project(2, "Megaslap");
Project em5000 = new Project(3, "Emojimaster5000");

List<Project> projects = new List<Project>
{
    ump,
    ms,
    em5000
};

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
app.MapPost("/projects/", (CreateProjectDto dto) => {
    if(!string.IsNullOrWhiteSpace(dto.Name))
    {
        Project newProject = new Project(nextId, dto.Name)
        {
            Description = dto.Description,
            RepositoryUrl = dto.RepositoryUrl,
            DemoUrl = dto.DemoUrl
        };
        projects.Add(newProject);
        nextId++;
        return Results.Created("/projects/" + newProject.Id, newProject);
    } else
    {
        return Results.BadRequest();
    }
});

//PUT
app.MapPut("/projects/{id:int}", (int id, UpdateProjectDto dto) =>
{
    if(id == dto.Id)
    {
        
    }
});



app.Run();

record WeatherForecast(DateOnly Date, int TemperatureC, string? Summary)
{
    public int TemperatureF => 32 + (int)(TemperatureC / 0.5556);
}
