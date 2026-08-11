import type { TaskItem } from "../task/Tasks";
import type { CreateProjectRequest, Project } from "./Project";
import { apiFetch } from "@/lib/api-client";

export const projectsApi = {
  getAll: () => apiFetch<Project[]>(`/project`),
  getById: (id: string) => apiFetch<Project>(`/project/${id}`),
  getTasksByProjectId: (id: string) =>
    apiFetch<TaskItem[]>(`/project/${id}/tasks`),
  create: (data: CreateProjectRequest) =>
    apiFetch<Project>("/project", {
      method: "POST",
      body: JSON.stringify(data),
    }),
};
