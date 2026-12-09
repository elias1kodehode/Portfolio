import { useState } from "react";
import FormField from "./ui/FormField";

const initialFormData = {
  name: "",
  description: "",
  repositoryUrl: "",
  demoUrl: "",
};
export default function ProjectForm({ onProjectCreated }) {
  const [formData, setFormData] = useState(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData({ ...formData, [name]: value });
  }
  async function handleSubmit(event) {
    event.preventDefault();
    console.log("SUBMIT", formData);
    setSubmitError(null);
    setIsSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 5000));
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
      onProjectCreated(newProject);
      setFormData(initialFormData);
    } catch (error) {
      console.error(error);
      setSubmitError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  }
  console.log(formData);
  return (
    <div className="border rounded-2xl p-6 w-full max-w-xl mx-auto">
      <h2 className="text-2xl font-bold">Create Project</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <FormField
          name="name"
          label="Project name"
          type="text"
          value={formData.name}
          required="true"
          onChange={handleChange}
        />
        <FormField
          name="description"
          label="Description"
          type="textarea"
          value={formData.description}
          onChange={handleChange}
        />
        <FormField
          name="repositoryUrl"
          label="Repository URL"
          type="url"
          value={formData.repositoryUrl}
          onChange={handleChange}
        />
        <FormField
          name="demoUrl"
          label="Demo URL"
          type="url"
          value={formData.demoUrl}
          onChange={handleChange}
        />

        {submitError && (
          <p role="alert" className="text-sm text-red-600">
            {submitError}
          </p>
        )}
        <button
          disabled={isSubmitting}
          className="disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 bg-blue-600 text-white rounded-md p-3 cursor-pointer enabled:hover:bg-blue-700"
          type="submit"
        >
          {isSubmitting && (
            <span className="size-4 rounded-full border-2 border-white/30 border-t-white motion-safe:animate-spin" />
          )}
          {isSubmitting ? "Creating project..." : "Create project"}
        </button>
      </form>
    </div>
  );
}
