"use client";

import { ChangeEvent, useState } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Edit } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { toast } from "sonner";
import { getBadgeVariant, TASK_STATUS_LIST } from "@/constants/task-status";
import { useTaskStore } from "@/store/task-store";
import { Badge } from "../ui/badge";
import { prisma } from "@/lib/prisma";

type Task = NonNullable<Awaited<ReturnType<typeof prisma.task.findFirst>>>;

export default function EditTaskForm({ task }: { task: Task }) {
  const [formData, setFormData] = useState({
    title: task.title,
    description: task.description,
    status: task.status,
  });
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const { title, description } = formData;
  function handleChange(
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setFormData((prevState) => ({
      ...prevState,
      [e.target.id]: e.target.value,
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!title.trim()) {
      toast.error("Title is required");
      return;
    }

    setLoading(true);

    try {
      console.log(formData);
      const res = await fetch("/api/tasks/edit", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          taskId: task.id,
          ...formData,
        }),
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Failed to create task");

      toast.success("Task updated!");
      useTaskStore.getState().refetchTasks();
      setOpen(false);
      setFormData({ title: "", description: "", status: "todo" });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }

  console.log(task.status);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button className="group hover:bg-secondary rounded flex justify-start items-center gap-2 p-1 transition text-xs capitalize">
          <Edit className="group-hover:text-primary" size={12} /> Edit task
        </button>
      </SheetTrigger>
      <SheetContent>
        <form onSubmit={handleSubmit}>
          <SheetHeader>
            <SheetTitle>Create a new task</SheetTitle>
            <SheetDescription>Create a new task</SheetDescription>
          </SheetHeader>
          <div className="w-full px-4">
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="email">Title</FieldLabel>
                <Input
                  id="title"
                  type="title"
                  placeholder="Enter task title"
                  required
                  onChange={handleChange}
                  value={title}
                />
              </Field>
              <Field>
                <div className="flex items-center">
                  <FieldLabel htmlFor="password">
                    Description{" "}
                    <span className="text-gray-500">(Optional)</span>
                  </FieldLabel>
                </div>
                <Textarea
                  id="description"
                  placeholder="Enter task description"
                  onChange={handleChange}
                  value={description || ""}
                />
              </Field>
              <Field>
                <div className="flex items-center">
                  <FieldLabel htmlFor="password">Status</FieldLabel>
                </div>
                <Select
                  defaultValue={task.status}
                  onValueChange={(e) => {
                    setFormData((prevState) => ({
                      ...prevState,
                      status: e,
                    }));
                  }}
                >
                  <SelectTrigger className="w-[180px] border">
                    <SelectValue
                      className="capitalize"
                      placeholder="Select a status"
                    />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {TASK_STATUS_LIST.map((status) => (
                        <SelectItem
                          className="capitalize"
                          key={status}
                          value={status}
                        >
                          <Badge variant={getBadgeVariant(status)}>
                            {status}
                          </Badge>
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </Field>
            </FieldGroup>
          </div>
          <SheetFooter>
            <Field>
              <Button disabled={loading} type="submit">
                Edit Task
              </Button>
              <SheetClose asChild>
                <Button disabled={loading} variant="outline">
                  Close
                </Button>
              </SheetClose>
            </Field>
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  );
}
