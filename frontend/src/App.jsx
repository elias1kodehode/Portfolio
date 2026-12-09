import { useState, useEffect } from "react";
import ProjectCard from "./components/ProjectCard";
import Loading from "./components/Loading";
import ErrorMessage from "./components/ErrorMessage";
import EmptyProjects from "./components/EmptyProjects";
import ProjectForm from "./components/ProjectForm";

function App() {
  const [projects, setProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingProject, setEditingProject] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5202/projects")
      .then((response) => {
        if (!response.ok) {
          throw new Error(
            `Status: ${response.status} - ${response.statusText}`,
          );
        }
        return response.json();
      })
      .then((data) => {
        setProjects(data);
      })
      .catch((error) => {
        console.error(error);
        setError(error.message);
      })
      .finally(() => setIsLoading(false));
  }, []);
  function handleProjectCreated(newProject) {
    setProjects((previous) => {
      return [...previous, newProject];
    });
  }
  function handleEditProject(project) {
    setEditingProject(project);
    console.log("EDIT PRESSED", editingProject);
  }
  console.log(projects);
  // return <Loading />;
  // return <CreateProjectForm />;
  return (
    <>
      <h1 className="animate-bounce text-6xl text-center m-4 text-shadow-md">
        PORTFOOOLIO
      </h1>
      <main className="grid grid-cols-1 gap-2 m-auto">
        {isLoading ? (
          <Loading />
        ) : error ? (
          <ErrorMessage message={error} />
        ) : projects.length === 0 ? (
          <EmptyProjects />
        ) : (
          projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onEdit={handleEditProject}
            />
          ))
        )}
      </main>
      <ProjectForm onProjectCreated={handleProjectCreated} />
    </>
  );
}

export default App;
