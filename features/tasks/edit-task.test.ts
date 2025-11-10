import { describe, it, expect } from "vitest";
import { editTask, Task } from "./edit-task";

describe("editTask", () => {
  const task: Task = {
    id: "1",
    title: "Old title",
    description: "Old desc",
    status: "todo",
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  it("updates title", () => {
    const updated = editTask(task, { title: "New title" });
    expect(updated.title).toBe("New title");
    expect(updated.description).toBe("Old desc");
  });

  it("throws if title is empty", () => {
    expect(() => editTask(task, { title: " " })).toThrow(
      "Title cannot be empty"
    );
  });

  it("updates multiple fields", () => {
    const updated = editTask(task, { title: "New", status: "done" });
    expect(updated.status).toBe("done");
    expect(updated.title).toBe("New");
  });
});
