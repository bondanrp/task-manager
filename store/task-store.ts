import { create } from "zustand";
import { prisma } from "@/lib/prisma";

type Task = NonNullable<Awaited<ReturnType<typeof prisma.task.findFirst>>>;

interface TaskStore {
  tasks: Task[];
  setTasks: (tasks: Task[]) => void;
  refetchTasks: () => Promise<void>;
}

export const useTaskStore = create<TaskStore>((set) => ({
  tasks: [],
  setTasks: (tasks) => set({ tasks }),
  refetchTasks: async () => {
    try {
      const res = await fetch("/api/tasks/list");
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to fetch tasks");
      set({ tasks: data.tasks });
    } catch (err) {
      console.error(err);
    }
  },
}));
