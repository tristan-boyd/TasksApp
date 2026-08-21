import { apiFetch } from "@/lib/api-client";
import type { CreateTaskRequest, TaskItem } from "./tasks.types";

export const tasksApi = {
  getAll: () => apiFetch<TaskItem[]>(`/tasks`),
  create: (data: CreateTaskRequest) =>
    apiFetch<TaskItem>("/tasks", {
      method: "POST",
      body: JSON.stringify(data),
    }),
};
