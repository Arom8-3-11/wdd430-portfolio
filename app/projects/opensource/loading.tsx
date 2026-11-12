import ProjectListSkeleton from "@/components/ProjectListSkeleton";

export default function Loading() {
  return (
    <main
      aria-busy="true"
      aria-label="Loading open source projects"
      className="mx-auto w-full max-w-6xl px-6 py-16 sm:px-10 sm:py-24"
    >
      <section>
        <div className="mb-2 h-4 w-36 animate-pulse rounded bg-emerald-100" />
        <div className="mb-8 h-12 w-3/4 animate-pulse rounded bg-slate-200 sm:w-1/2" />
        <ProjectListSkeleton />
      </section>
    </main>
  );
}
