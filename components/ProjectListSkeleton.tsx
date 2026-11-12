export default function ProjectListSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="grid gap-5 md:grid-cols-2"
    >
      {[1, 2].map((item) => (
        <div
          key={item}
          className="animate-pulse rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
        >
          <div className="h-6 w-2/3 rounded bg-slate-200" />
          <div className="mt-5 h-4 w-full rounded bg-slate-100" />
          <div className="mt-2 h-4 w-5/6 rounded bg-slate-100" />
          <div className="mt-8 h-4 w-1/2 rounded bg-slate-200" />
        </div>
      ))}
    </div>
  );
}
