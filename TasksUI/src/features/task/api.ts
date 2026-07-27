import type { TaskItem } from "./Tasks.d.ts";

export async function fetchTasks(): Promise<TaskItem[]> {
  const apiUrl = import.meta.env.VITE_API_URL;
  const response = await fetch(`${apiUrl}/task`);
  if (!response.ok) {
    throw new Error(`Failed to fetch tasks: ${response.status}`);
  }
  return response.json();
}
