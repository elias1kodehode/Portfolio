import { useState, useEffect } from "react";
import ProjectCard from "./components/ProjectCard";

function App() {
  const [projects, setProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5202/projects")
      .then((response) => response.json())
      .then((data) => {
        setProjects(data);
      })
      .catch((error) => {
        console.error(error);
        setError(error.message);
      })
      .finally(() => setIsLoading(false));
  }, []);

  console.log(projects);
  return (
    <>
      <h1 className="animate-bounce text-6xl text-center m-4 text-shadow-md">
        PORTFOOOLIO
      </h1>
      <main className="grid grid-cols-1 gap-2 w-xl m-auto">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </main>
    </>
  );
}

export default App;
