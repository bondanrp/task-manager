export interface CreateTaskParams {
  title: string;
  description?: string;
  status?: "todo" | "in progress" | "done" | string;
}

export function createTask(params: CreateTaskParams) {
  if (!params.title.trim()) throw new Error("Title is required");

  return {
    id: crypto.randomUUID(),
    title: params.title,
    description: params.description || null,
    status: params.status || "todo",
    createdAt: new Date(),
    updatedAt: new Date(),
  };
}
