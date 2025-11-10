import { describe, it, expect } from "vitest";
import { deleteTask } from "./delete-task";
import { Task } from "./edit-task";

describe("deleteTask", () => {
  const tasks: Task[] = [
    {
      id: "1",
      title: "A",
      description: null,
      status: "todo",
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: "2",
      title: "B",
      description: null,
      status: "todo",
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ];

  it("removes the task with matching id", () => {
    const updated = deleteTask(tasks, "1");
    expect(updated).toHaveLength(1);
    expect(updated[0].id).toBe("2");
  });

  it("does nothing if id not found", () => {
    const updated = deleteTask(tasks, "3");
    expect(updated).toHaveLength(2);
  });
});
