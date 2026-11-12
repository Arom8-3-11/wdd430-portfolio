import { getProjectById } from "@/lib/projects-db";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(_request: Request, { params }: RouteContext) {
  const { id } = await params;

  // Accept only positive decimal IDs that JavaScript can represent safely.
  if (!/^[1-9]\d*$/.test(id) || !Number.isSafeInteger(Number(id))) {
    return Response.json({ error: "Invalid project id" }, { status: 400 });
  }

  const project = await getProjectById(Number(id));
  if (!project) {
    return Response.json({ error: "Project not found" }, { status: 404 });
  }

  return Response.json(project);
}
