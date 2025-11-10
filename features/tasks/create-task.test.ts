import { describe, it, expect } from "vitest";
import { createTask } from "./create-task";

describe("createTask", () => {
  it("creates a task with all fields", () => {
    const task = createTask({
      title: "Test task",
      description: "desc",
      status: "todo",
    });
    expect(task.id).toBeDefined();
    expect(task.title).toBe("Test task");
    expect(task.description).toBe("desc");
    expect(task.status).toBe("todo");
    expect(task.createdAt).toBeInstanceOf(Date);
    expect(task.updatedAt).toBeInstanceOf(Date);
  });

  it("throws an error if title is empty", () => {
    expect(() => createTask({ title: " " })).toThrow("Title is required");
  });

  it("defaults status and description", () => {
    const task = createTask({ title: "No desc" });
    expect(task.description).toBeNull();
    expect(task.status).toBe("todo");
  });
});
