import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import CreateTaskForm from "@/components/tasks/create-task-form";
import TaskList from "@/components/tasks/task-list";

export default async function HomePage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <div className="container mx-auto p-12">
        <div className="flex items-center justify-between w-full mb-4">
          <div>
            <h1 className="text-3xl font-bold mb-2">Task Manager</h1>
            <p className="text-gray-600">Welcome, {user.email}</p>
          </div>
          <CreateTaskForm />
        </div>
        <TaskList />
      </div>
    </div>
  );
}
