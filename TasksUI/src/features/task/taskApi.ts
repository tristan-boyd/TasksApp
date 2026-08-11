import { apiFetch } from "@/lib/api-client";
import type { CreateTaskRequest, TaskItem } from "./Tasks";

export const tasksApi = {
  getAll: () => apiFetch<TaskItem[]>(`/task`),
  create: (data: CreateTaskRequest) =>
    apiFetch<TaskItem>("/project", {
      method: "POST",
      body: JSON.stringify(data),
    }),
};

export async function fetchTasks(): Promise<TaskItem[]> {
  const apiUrl = import.meta.env.VITE_API_URL;
  const response = await fetch(`${apiUrl}/task`);
  if (!response.ok) {
    throw new Error(`Failed to fetch tasks: ${response.status}`);
  }
  return response.json();
}

export async function createTask(
  createTaskRequest: CreateTaskRequest,
): Promise<TaskItem> {
  const apiUrl = import.meta.env.VITE_API_URL;
  const response = await fetch(`${apiUrl}/task`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(createTaskRequest),
  });
  if (!response.ok) {
    throw new Error(`Failed to create task: ${response.status}`);
  }
  return response.json();
}
