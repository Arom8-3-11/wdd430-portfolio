import { sql } from "@vercel/postgres";

export interface Project {
  id: number;
  title: string;
  description: string;
  type: "opensource" | "school";
  technologies: string[];
  link?: string;
}

interface ProjectRow extends Omit<Project, "link"> {
  link: string | null;
}

const PROJECTS_PER_PAGE = 2;
const MAX_SEARCH_LENGTH = 100;

function sanitizeSearchQuery(query: string) {
  return query
    .replace(/[\u0000-\u001f\u007f]/g, "")
    .trim()
    .slice(0, MAX_SEARCH_LENGTH);
}

function mapProject(row: ProjectRow): Project {
  const { link, ...project } = row;
  return link === null ? project : { ...project, link };
}

export async function getProjects(
  type?: string | null,
): Promise<Project[]> {
  const result = type
    ? await sql<ProjectRow>`
        SELECT id, title, description, type, technologies, link
        FROM projects
        WHERE type = ${type}
        ORDER BY id
      `
    : await sql<ProjectRow>`
        SELECT id, title, description, type, technologies, link
        FROM projects
        ORDER BY id
      `;

  return result.rows.map(mapProject);
}

export async function getProjectById(id: number): Promise<Project | null> {
  const { rows } = await sql<ProjectRow>`
    SELECT id, title, description, type, technologies, link
    FROM projects
    WHERE id = ${id}
  `;

  return rows[0] ? mapProject(rows[0]) : null;
}

export async function fetchFilteredProjects(
  query: string,
  page: number,
): Promise<Project[]> {
  const searchPattern = `%${sanitizeSearchQuery(query)}%`;
  const safePage =
    Number.isSafeInteger(page) && page > 0
      ? Math.min(page, Math.floor(Number.MAX_SAFE_INTEGER / PROJECTS_PER_PAGE))
      : 1;
  const offset = (safePage - 1) * PROJECTS_PER_PAGE;
  const { rows } = await sql<ProjectRow>`
    SELECT id, title, description, type, technologies, link
    FROM projects
    WHERE title ILIKE ${searchPattern}
      OR description ILIKE ${searchPattern}
      OR type ILIKE ${searchPattern}
      OR array_to_string(technologies, ' ') ILIKE ${searchPattern}
    ORDER BY id
    LIMIT ${PROJECTS_PER_PAGE}
    OFFSET ${offset}
  `;

  return rows.map(mapProject);
}

export async function fetchProjectsPages(query: string): Promise<number> {
  const searchPattern = `%${sanitizeSearchQuery(query)}%`;
  const { rows } = await sql<{ total: number }>`
    SELECT COUNT(*)::int AS total
    FROM projects
    WHERE title ILIKE ${searchPattern}
      OR description ILIKE ${searchPattern}
      OR type ILIKE ${searchPattern}
      OR array_to_string(technologies, ' ') ILIKE ${searchPattern}
  `;

  return Math.max(1, Math.ceil((rows[0]?.total ?? 0) / PROJECTS_PER_PAGE));
}
