import { Suspense } from "react";
import ProjectList from "@/components/ProjectList";
import ProjectListSkeleton from "@/components/ProjectListSkeleton";
import { getProjects } from "@/lib/projects-db";
import { connection } from "next/server";

async function SchoolProjectList() {
  await connection();
  const projects = await getProjects("school");

  if (projects.length === 0) {
    return <p className="text-slate-700">No projects found.</p>;
  }

  return <ProjectList projects={projects} />;
}

export default function SchoolProjectsPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-16 sm:px-10 sm:py-24">
      <section aria-labelledby="projects-title">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-800">
          Coursework
        </p>
        <h1
          id="projects-title"
          className="mb-8 mt-2 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl"
        >
          School Projects
        </h1>
        <Suspense fallback={<ProjectListSkeleton />}>
          <SchoolProjectList />
        </Suspense>
      </section>
    </main>
  );
}
