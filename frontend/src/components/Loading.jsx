export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 min-h-64">
      <div className="motion-safe:animate-spin rounded-full border-4 border-slate-300 border-t-blue-500 size-10"></div>
      <p>Loading projects...</p>
    </div>
  );
}
