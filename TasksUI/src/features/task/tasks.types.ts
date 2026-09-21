export interface TaskItem {
  id: string;
  name: string;
  description: string;
  isComplete: boolean;
  createdAt: Date;
  projectId: string;
  status: TaskStatus;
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
  isComplete: boolean;
  status: TaskStatus;
}
export interface TaskFilters {
  projectId?: string;
}
