"use client";

import { useEffect, useState } from "react";
import { useTaskStore } from "@/store/task-store";
import { Badge } from "../ui/badge";
import {
  getBadgeVariant,
  TASK_STATUS_LIST,
  TaskStatus,
} from "@/constants/task-status";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { prisma } from "@/lib/prisma";
import { toast } from "sonner";
import { FileSearchCorner, Trash } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import CreateTaskForm from "./create-task-form";
import EditTaskForm from "./edit-task-form";

type Task = NonNullable<Awaited<ReturnType<typeof prisma.task.findFirst>>>;

export default function TaskList() {
  const { tasks, refetchTasks } = useTaskStore();

  useEffect(() => {
    refetchTasks();
  }, [refetchTasks]);

  if (!tasks.length)
    return (
      <div className="p-4 h-[calc(100vh-13rem)] flex flex-col items-center justify-center">
        <FileSearchCorner size={48} className="text-gray-400" />
        <p className="mt-4">No tasks found.</p>
        <p className="text-gray-400 mb-4">You have not created any task yet.</p>
        <CreateTaskForm />
      </div>
    );

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {TASK_STATUS_LIST.map((status) => {
        const taskWithStatus = tasks.filter((task) => task.status === status);
        return (
          <div className="" key={`list-${status}`}>
            <p className="capitalize mb-2">
              {status}{" "}
              <Badge variant="secondary" className="text-xs">
                {taskWithStatus.length}
              </Badge>
            </p>
            <div className="flex flex-col gap-4 bg-secondary rounded-2xl p-4 h-[calc(100vh-13rem)] overflow-auto">
              {taskWithStatus.length > 0 ? (
                taskWithStatus.map((task) => (
                  <div
                    key={task.id}
                    className="border rounded p-4 flex flex-col gap-1 bg-white"
                  >
                    <div className="flex justify-between items-center">
                      <h3 className="font-bold">{task.title}</h3>
                      <TaskStatusBadge task={task} />
                    </div>
                    {task.description && (
                      <p className="text-gray-600">{task.description}</p>
                    )}
                    <p className="text-xs text-gray-400">
                      Created: {new Date(task.createdAt).toLocaleString()}
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-secondary-foreground">
                  You have no tasks in this status
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function TaskStatusBadge({ task }: { task: Task }) {
  const [open, setOpen] = useState(false);

  async function handleEdit(taskId: string, status: TaskStatus) {
    try {
      await fetch("/api/tasks/edit", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          taskId,
          status,
        }),
      }).then(() => {
        setOpen(false);
        toast.success("Task updated!");
        useTaskStore.getState().refetchTasks();
      });
    } catch (err) {
      console.error(err);
    }
  }
  async function handleDelete(taskId: string) {
    try {
      await fetch("/api/tasks/delete", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ taskId }),
      }).then(() => {
        setOpen(false);
        toast.success("Task removed!");
        useTaskStore.getState().refetchTasks();
      });
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger>
        <Badge className="capitalize" variant={getBadgeVariant(task.status)}>
          {task.status}
        </Badge>
      </PopoverTrigger>
      <PopoverContent className="p-4!">
        <div className="flex flex-col gap-1">
          <p className="px-2 text-muted-foreground text-xs font-bold">
            Change status
          </p>
          {TASK_STATUS_LIST.map((status) => (
            <button
              onClick={() => handleEdit(task.id, status)}
              className="hover:bg-secondary rounded flex justify-start p-1 transition text-xs capitalize"
              key={`${task.id}-${status}`}
            >
              <Badge className="capitalize" variant={getBadgeVariant(status)}>
                {status}
              </Badge>
            </button>
          ))}
          <hr />
          <EditTaskForm task={task} />

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <button className="group hover:bg-secondary rounded flex justify-start items-center gap-2 p-1 transition text-xs capitalize">
                <Trash
                  className="group-hover:text-destructive transition"
                  size={12}
                />{" "}
                Remove task
              </button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete
                  your task.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={() => handleDelete(task.id)}>
                  Continue
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </PopoverContent>
    </Popover>
  );
}
