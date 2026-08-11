export const projectKeys = {
  all: ["projects", "project"] as const,
  detail: (id: string) => [...projectKeys.all, id] as const,
};
