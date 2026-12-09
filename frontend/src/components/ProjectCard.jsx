export default function ProjectCard({ project, onEdit }) {
  const { name, description, repositoryUrl, demoUrl } = project;
  return (
    <div className="border flex flex-col rounded-2xl p-2 shadow-2xl m-2">
      <h2 className="font-bold text-2xl">{name}</h2>
      <p>{description}</p>
      <div className="flex flex-col">
        {repositoryUrl && (
          <a target="_blank" href={repositoryUrl}>
            View repository
          </a>
        )}
        {demoUrl && (
          <a target="_blank" href={demoUrl}>
            View demo
          </a>
        )}
      </div>
      <button onClick={() => onEdit(project)}>Edit</button>
    </div>
  );
}
