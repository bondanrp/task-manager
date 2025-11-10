export type TaskStatus = "todo" | "in progress" | "done" | string;

export interface Task {
  id: string;
  title: string;
  description: string | null;
  status: TaskStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface EditTaskParams {
  title?: string;
  description?: string | null;
  status?: TaskStatus;
}

export function editTask(task: Task, updates: EditTaskParams): Task {
  if (updates.title !== undefined && !updates.title.trim()) {
    throw new Error("Title cannot be empty");
  }

  return {
    ...task,
    title: updates.title ?? task.title,
    description: updates.description ?? task.description,
    status: updates.status ?? task.status,
    updatedAt: new Date(),
  };
}
