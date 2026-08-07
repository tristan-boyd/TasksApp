export interface Project {
  id: string;
  name: string;
  description: string;
  tasks: TaskItem[];
  createdAt: Date;
}

export interface CreateProjectRequest {
  name: string;
  description: string;
}
