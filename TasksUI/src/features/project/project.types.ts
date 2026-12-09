export interface Project {
  id: string;
  name: string;
  description: string;
  createdAt: Date;
}

export interface CreateProjectRequest {
  name: string;
}

export interface UpdateProjectRequest {
  name: string;
  description: string;
}
