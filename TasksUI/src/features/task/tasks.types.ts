export interface TaskItem {
  id: string;
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
  projectId: string;
  status: TaskStatus;
  order: number | undefined;
}

export const TASK_STATUSES = ["Backlog", "InProgress", "Completed"] as const;

export type TaskStatus = (typeof TASK_STATUSES)[number];

export interface CreateTaskRequest {
  name: string;
  projectId: string | undefined;
}
export interface UpdateTaskRequest {
  name: string;
  description: string;
  status: TaskStatus;
  order: number | undefined;
}
export interface TaskFilters {
  projectId?: string;
}
