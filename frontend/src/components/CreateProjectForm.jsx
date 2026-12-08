import { useState } from "react";

export default function CreateProjectForm() {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    repositoryUrl: "",
    demoUrl: "",
  });
  function handleChange(event) {
    const { name, value } = event.target;

    setFormData({ ...formData, [name]: value });
  }
  async function handleSubmit(event) {
    event.preventDefault();
    console.log("SUBMIT", formData);
    try {
      const result = await fetch("http://localhost:5202/projects", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      if (!result.ok) {
        throw new Error(`Status: ${result.status} - ${result.statusText}`);
      }
      const newProject = await result.json();
      console.log(newProject);
    } catch (error) {
      console.error(error);
    }
  }
  console.log(formData);
  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="projectName">Project Name</label>
      <input
        id="projectName"
        type="text"
        name="name"
        value={formData.name}
        onChange={handleChange}
      />

      <label htmlFor="description">Description</label>
      <textarea
        id="description"
        name="description"
        value={formData.description}
        onChange={handleChange}
      ></textarea>

      <label htmlFor="repositoryUrl">Repository URL</label>
      <input
        type="url"
        name="repositoryUrl"
        id="repositoryUrl"
        value={formData.repositoryUrl}
        onChange={handleChange}
      />

      <label htmlFor="demoUrl">Demo URL</label>
      <input
        type="url"
        name="demoUrl"
        id="demoUrl"
        value={formData.demoUrl}
        onChange={handleChange}
      />
      <button type="submit">Create project</button>
    </form>
  );
}
