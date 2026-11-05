"use client";

import { useEffect, useState } from "react";
import ProjectList from "@/components/ProjectList";
import type { Project } from "@/lib/projects-db";

interface ProjectsFromApiProps {
  endpoint: string;
}

export default function ProjectsFromApi({ endpoint }: ProjectsFromApiProps) {
  const [projects, setProjects] = useState<Project[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProjects() {
      setProjects(null);
      setError(null);

      try {
        const response = await fetch(endpoint, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const data: Project[] = await response.json();
        setProjects(data);
      } catch (loadError) {
        if (loadError instanceof Error && loadError.name !== "AbortError") {
          setError(loadError.message);
        }
      }
    }

    void loadProjects();
    // Cancel obsolete requests when the endpoint changes or this component unmounts.
    return () => controller.abort();
  }, [endpoint]);

  if (error) {
    return (
      <p role="alert" className="text-red-800">
        Could not load projects: {error}
      </p>
    );
  }

  if (!projects) {
    return (
      <p role="status" className="text-slate-700">
        Loading projects...
      </p>
    );
  }

  if (projects.length === 0) {
    return <p className="text-slate-700">No projects found.</p>;
  }

  return <ProjectList projects={projects} />;
}
