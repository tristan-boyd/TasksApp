import type { TaskItem } from "../task/Tasks";
import type { CreateProjectRequest, Project } from "./Project";

export async function useFetchProjects(): Promise<Project[]> {
  const apiUrl = import.meta.env.VITE_API_URL;
  const response = await fetch(`${apiUrl}/project`);
  if (!response.ok) {
    throw new Error(`Failed to fetch projects: ${response.status}`);
  }
  return response.json();
}

export async function useFetchProject(id: string): Promise<Project> {
  const apiUrl = import.meta.env.VITE_API_URL;
  const response = await fetch(`${apiUrl}/project/${id}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch project ${id}: ${response.status}`);
  }
  return response.json();
}

export async function useFetchTasksByProjectId(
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

export async function useCreateProject(
  createProjectRequest: CreateProjectRequest,
): Promise<Project> {
  const apiUrl = import.meta.env.VITE_API_URL;
  const response = await fetch(`${apiUrl}/project`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(createProjectRequest),
  });
  if (!response.ok) {
    throw new Error(`Failed to create project: ${response.status}`);
  }
  return response.json();
}
