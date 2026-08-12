import { useQuery } from "@tanstack/react-query";
import { projectsApi } from "./projectApi";
import { taskKeys } from "../task/taskQueryKeys";

export function useGetProjects() {
  return useQuery({
    queryKey: ["projects"],
    queryFn: projectsApi.getAll,
  });
}

export function useGetProject(projectId?: string) {
  return useQuery({
    queryKey: ["project", projectId],
    queryFn: () => projectsApi.getById(projectId!),
    enabled: !!projectId,
  });
}

export function useGetTasksByProjectId(projectId?: string) {
  return useQuery({
    queryKey: taskKeys.byProject(projectId!),
    queryFn: () => projectsApi.getTasksByProjectId(projectId!),
    enabled: !!projectId,
  });
}
