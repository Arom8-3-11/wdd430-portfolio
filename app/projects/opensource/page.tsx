import ProjectList from "@/components/ProjectList";
import { getProjects } from "@/lib/projects-db";
import { connection } from "next/server";

export default async function OpenSourceProjectsPage() {
  await connection();
  const projects = await getProjects("opensource");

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
        {projects.length > 0 ? (
          <ProjectList projects={projects} />
        ) : (
          <p className="text-slate-700">No projects found.</p>
        )}
      </section>
    </main>
  );
}
