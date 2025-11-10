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
import { PencilLine } from "lucide-react";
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
import { createTask } from "@/features/tasks/create-task";
export default function CreateTaskForm() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "todo",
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
      const taskData = createTask(formData);
      const res = await fetch("/api/tasks/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(taskData),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Failed to create task");

      toast.success("Task created!");
      useTaskStore.getState().refetchTasks();
      setOpen(false);
      setFormData({ title: "", description: "", status: "todo" });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="outline">
          Create task <PencilLine />
        </Button>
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
                  value={description}
                />
              </Field>
              <Field>
                <div className="flex items-center">
                  <FieldLabel htmlFor="password">Status</FieldLabel>
                </div>
                <Select
                  defaultValue="todo"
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
                Create Task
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
