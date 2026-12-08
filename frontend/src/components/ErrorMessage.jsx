export default function ErrorMessage({ message }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 min-h-64">
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="size-12 text-red-500"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      >
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="7" x2="12" y2="13" />
        <circle cx="12" cy="17" r="0.9" fill="currentColor" stroke="none" />
      </svg>
      <h2>Something went wrong</h2>
      <p>{message}</p>
    </div>
  );
}
