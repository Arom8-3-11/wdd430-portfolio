export interface Project {
  id: number;
  title: string;
  description: string;
  type: "opensource" | "school";
  technologies: string[];
  link?: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "WDD430 Portfolio",
    description:
      "A portfolio built with the Next.js App Router, reusable components, and responsive styling.",
    type: "school",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    link: "https://github.com/Arom8-3-11/wdd430-portfolio",
  },
  {
    id: 2,
    title: "Galaci Studios",
    description:
      "A photography portfolio website featuring a multi-page presentation of creative work.",
    type: "opensource",
    technologies: ["HTML", "CSS", "JavaScript"],
    link: "https://github.com/Arom8-3-11/wdd231/tree/main/final",
  },
];

export function getProjects(type?: string | null): Project[] {
  if (type) return projects.filter((project) => project.type === type);
  return projects;
}

export function getProjectById(id: number): Project | null {
  return projects.find((project) => project.id === id) ?? null;
}
