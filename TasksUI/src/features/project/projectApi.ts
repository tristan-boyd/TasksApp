import { parseTaskDates } from "../task/taskApi";
import type { TaskItem } from "../task/tasks.types";
import type {
  CreateProjectRequest,
  Project,
  UpdateProjectRequest,
} from "./project.types";
import { apiFetch } from "@/lib/api-client";

export function parseProjectDates(project: Project): Project {
  return {
    ...project,
    createdAt: new Date(project.createdAt),
  };
}

export const projectsApi = {
  getAll: () =>
    apiFetch<Project[]>(`/projects`).then((projects) =>
      projects.map(parseProjectDates),
    ),
  getById: (id: string) =>
    apiFetch<Project>(`/projects/${id}`).then(parseProjectDates),
  getTasksByProjectId: (id: string) =>
    apiFetch<TaskItem[]>(`/projects/${id}/tasks`).then((tasks) =>
      tasks.map(parseTaskDates),
    ),
  create: (data: CreateProjectRequest) =>
    apiFetch<Project>("/projects", {
      method: "POST",
      body: JSON.stringify(data),
    }).then(parseProjectDates),
  update: (id: string, data: UpdateProjectRequest) =>
    apiFetch<Project>(`/projects/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }).then(parseProjectDates),
};
