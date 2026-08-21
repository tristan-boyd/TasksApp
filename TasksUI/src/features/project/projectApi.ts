import type { TaskItem } from "../task/tasks.types";
import type { CreateProjectRequest, Project } from "./project.types";
import { apiFetch } from "@/lib/api-client";

export const projectsApi = {
  getAll: () => apiFetch<Project[]>(`/projects`),
  getById: (id: string) => apiFetch<Project>(`/projects/${id}`),
  getTasksByProjectId: (id: string) =>
    apiFetch<TaskItem[]>(`/projects/${id}/tasks`),
  create: (data: CreateProjectRequest) =>
    apiFetch<Project>("/projects", {
      method: "POST",
      body: JSON.stringify(data),
    }),
};
