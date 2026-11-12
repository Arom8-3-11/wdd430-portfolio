import { Suspense } from "react";
import Pagination from "@/components/Pagination";
import ProjectList from "@/components/ProjectList";
import ProjectListSkeleton from "@/components/ProjectListSkeleton";
import ProjectSearch from "@/components/ProjectSearch";
import {
  fetchFilteredProjects,
  fetchProjectsPages,
} from "@/lib/projects-db";

interface ProjectsPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

function sanitizeQuery(value: string | string[] | undefined) {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, 100);
}

function parsePage(value: string | string[] | undefined) {
  if (typeof value !== "string" || !/^[1-9]\d*$/.test(value)) return 1;
  const page = Number(value);
  return Number.isSafeInteger(page) ? page : 1;
}

async function ProjectsContent({
  searchParams,
}: ProjectsPageProps) {
  const params = await searchParams;
  const query = sanitizeQuery(params.query);
  const totalPages = await fetchProjectsPages(query);
  const currentPage = Math.min(parsePage(params.page), totalPages);
  const projects = await fetchFilteredProjects(query, currentPage);

  return (
    <>
      <ProjectSearch key={query} />
      {projects.length > 0 ? (
        <ProjectList projects={projects} />
      ) : (
        <p className="text-slate-700">No projects found.</p>
      )}
      <Pagination totalPages={totalPages} currentPage={currentPage} />
    </>
  );
}

export default function ProjectsPage(props: ProjectsPageProps) {
  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-16 sm:px-10 sm:py-24">
      <section aria-labelledby="projects-title">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-800">
          Portfolio
        </p>
        <h1
          id="projects-title"
          className="mb-8 mt-2 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl"
        >
          Projects Overview
        </h1>
        <Suspense fallback={<ProjectListSkeleton />}>
          <ProjectsContent searchParams={props.searchParams} />
        </Suspense>
      </section>
    </main>
  );
}
