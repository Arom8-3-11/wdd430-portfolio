import ProjectsFromApi from "@/components/ProjectsFromApi";

export default function OpenSourceProjectsPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-16 sm:px-10 sm:py-24">
      <section aria-labelledby="projects-title">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-800">
          Community work
        </p>
        <h1
          id="projects-title"
          className="mb-8 mt-2 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl"
        >
          Open Source Projects
        </h1>
        <ProjectsFromApi endpoint="/api/projects?type=opensource" />
      </section>
    </main>
  );
}
