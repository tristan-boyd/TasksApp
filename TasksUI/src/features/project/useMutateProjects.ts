import { useMutation } from "@tanstack/react-query";
import { useCreateProject } from "./projectApi";
import type { CreateProjectRequest } from "./Project";

export async function useCreateProject(
  createProjectRequest: CreateProjectRequest,
) {
  return useMutation({
    mutationKey: ["createProject"],
    mutationFn: () => useCreateProject(createProjectRequest),
  });
}
