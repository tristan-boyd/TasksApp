import { useQuery } from "@tanstack/react-query";
import { projectsApi } from "./projectApi";
import { taskKeys } from "../task/taskQueryKeys";
import { projectKeys } from "./projectQueryKeys";

export function useGetProjects() {
  return useQuery({
    queryKey: projectKeys.all,
    queryFn: projectsApi.getAll,
  });
}

export function useGetProject(projectId?: string) {
  return useQuery({
    queryKey: projectKeys.detail(projectId!),
    queryFn: () => projectsApi.getById(projectId!),
    enabled: !!projectId,
  });
}

export function useGetTasksByProjectId(projectId?: string) {
  return useQuery({
    queryKey: taskKeys.list({ projectId }),
    queryFn: () => projectsApi.getTasksByProjectId(projectId!),
    enabled: !!projectId,
  });
}
