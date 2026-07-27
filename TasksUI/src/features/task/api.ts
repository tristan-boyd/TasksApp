import type { TaskItem } from "./Tasks.d.ts";

const apiUrl = import.meta.env.VITE_API_URL;

export async function fetchTasks(): Promise<TaskItem[]> {
  const response = await fetch(`${apiUrl}/Task`);
  if (!response.ok) {
    throw new Error(`Failed to fetch tasks: ${response.status}`);
  }
  return response.json();
}
