export default function EmptyProjects() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 min-h-64">
      <svg
        viewBox="0 0 24 24"
        className="size-12 text-slate-500"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 7V5a2 2 0 0 1 2-2h4l3 3h7a2 2 0 0 1 2 2v2" />
        <path d="M3 7v12a2 2 0 0 0 2 2h13a2 2 0 0 0 2-1.5l2-8A1.2 1.2 0 0 0 21 10H7a2 2 0 0 0-2 1.5L3 19" />
      </svg>
      <h2>No projects yet</h2>
      <p>Projects will appear here once they've been added.</p>
    </div>
  );
}
