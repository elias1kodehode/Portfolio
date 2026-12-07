using Microsoft.AspNetCore.Mvc.ViewFeatures;

class Project
{
    public int Id { get; private set; }
    public string Name { get; set; } = "";

    public string Description { get; set; } = "";
    public string? RepositoryUrl { get; set; } = null;
    public string? DemoUrl { get; set; } = null;

    public Project(string name)
    {
        Name = name;
    }
}
