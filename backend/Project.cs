using Microsoft.AspNetCore.Mvc.ViewFeatures;

class Project
{
    public int Id {get; private set;} = 0;
    public string Name {get; set;} = "";

    public string Description {get; set;} = "";
    public string? RepositoryUrl {get; set;} = null; 
    public string? DemoUrl {get; set;} = null;

    public Project(int id, string name)
    {
        Id = id;
        Name = name;
    }
}