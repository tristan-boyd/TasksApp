import { apiFetch } from "@/lib/api-client";
import type {
  CreateTaskRequest,
  TaskItem,
  UpdateTaskRequest,
} from "./tasks.types";

export function parseTaskDates(task: TaskItem): TaskItem {
  return {
    ...task,
    createdAt: new Date(task.createdAt),
    updatedAt: new Date(task.updatedAt),
  };
}

export const tasksApi = {
  getAll: () =>
    apiFetch<TaskItem[]>(`/tasks`).then((tasks) => tasks.map(parseTaskDates)),
  create: (data: CreateTaskRequest) =>
    apiFetch<TaskItem>("/tasks", {
      method: "POST",
      body: JSON.stringify(data),
    }).then(parseTaskDates),
  update: (id: string, data: UpdateTaskRequest) =>
    apiFetch<TaskItem>(`/tasks/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }).then(parseTaskDates),
};
