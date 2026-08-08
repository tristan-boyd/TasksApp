import { useQuery } from "@tanstack/react-query";
import {
  useFetchProject,
  useFetchProjects,
  useFetchTasksByProjectId,
} from "./projectApi";

export function useGetProjects() {
  return useQuery({
    queryKey: ["projects"],
    queryFn: useFetchProjects,
  });
}

export function useGetProject(projectId?: string) {
  return useQuery({
    queryKey: ["project", projectId],
    queryFn: () => useFetchProject(projectId!),
    enabled: !!projectId,
  });
}

export function useGetTasksByProjectId(projectId?: string) {
  return useQuery({
    queryKey: ["tasks", projectId],
    queryFn: () => useFetchTasksByProjectId(projectId!),
    enabled: !!projectId,
  });
}
