export interface TaskItem {
  id: string;
  name: string;
  description: string;
  isComplete: boolean;
  createdAt: Date;
  projectId: string;
  status: TaskStatus;
}

export type TaskStatus = "Backlog" | "InProgress" | "Completed";

export interface CreateTaskRequest {
  name: string;
  projectId: string | undefined;
}
export interface TaskFilters {
  projectId?: string;
}
