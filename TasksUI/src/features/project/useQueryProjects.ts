import { useQuery } from "@tanstack/react-query";
import {
  fetchProject,
  fetchProjects,
  fetchTasksByProjectId,
} from "./projectApi";

export function useGetProjects() {
  return useQuery({
    queryKey: ["projects"],
    queryFn: fetchProjects,
  });
}

export function useGetProject(projectId?: string) {
  return useQuery({
    queryKey: ["project", projectId],
    queryFn: () => fetchProject(projectId!),
    enabled: !!projectId,
  });
}

export function useGetTasksByProjectId(projectId?: string) {
  return useQuery({
    queryKey: ["tasks", projectId],
    queryFn: () => fetchTasksByProjectId(projectId!),
    enabled: !!projectId,
  });
}
