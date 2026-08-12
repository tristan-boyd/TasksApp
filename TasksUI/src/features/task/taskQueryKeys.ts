export const taskKeys = {
  all: ["tasks"] as const,
  detail: (taskId: string) => [...taskKeys.all, "detail", taskId] as const,
  byProject: (projectId: string) =>
    [...taskKeys.all, "project", projectId] as const,
};
