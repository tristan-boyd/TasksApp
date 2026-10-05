import type { TaskItem } from "../task/tasks.types";

export interface Project {
  id: string;
  name: string;
  description: string;
  tasks: TaskItem[];
  createdAt: Date;
}

export interface CreateProjectRequest {
  name: string;
}

export interface UpdateProjectRequest {
  name: string;
  description: string;
}
