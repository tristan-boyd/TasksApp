import { apiFetch } from "@/lib/api-client";
import type {
  CreateTaskRequest,
  TaskItem,
  UpdateTaskRequest,
} from "./tasks.types";

export const tasksApi = {
  getAll: () => apiFetch<TaskItem[]>(`/tasks`),
  create: (data: CreateTaskRequest) =>
    apiFetch<TaskItem>("/tasks", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  update: (id: string, data: UpdateTaskRequest) =>
    apiFetch<TaskItem>(`/tasks/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
};
