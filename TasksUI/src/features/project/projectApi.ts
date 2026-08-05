import type { TaskItem } from "../task/Tasks";
import type { Project } from "./Project";

export async function fetchProjects(): Promise<Project[]> {
  const apiUrl = import.meta.env.VITE_API_URL;
  const response = await fetch(`${apiUrl}/project`);
  if (!response.ok) {
    throw new Error(`Failed to fetch projects: ${response.status}`);
  }
  return response.json();
}

export async function fetchProject(id: string): Promise<Project> {
  const apiUrl = import.meta.env.VITE_API_URL;
  const response = await fetch(`${apiUrl}/project/${id}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch project ${id}: ${response.status}`);
  }
  return response.json();
}

export async function fetchTasksByProjectId(
  projectId: string,
): Promise<TaskItem[]> {
  const apiUrl = import.meta.env.VITE_API_URL;
  const response = await fetch(`${apiUrl}/project/${projectId}/tasks`);
  if (!response.ok) {
    throw new Error(
      `Failed to fetch tasks for project ${projectId}: ${response.status}`,
    );
  }
  return response.json();
}
