export const taskKeys = {
  all: ["tasks", "task"] as const,
  detail: (id: string) => [...taskKeys.all, id] as const,
};
