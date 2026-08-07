import { useMutation } from "@tanstack/react-query";
import { createProject } from "./projectApi";
import type { CreateProjectRequest } from "./Project";

export async function useCreateProject(
  createProjectRequest: CreateProjectRequest,
) {
  return useMutation({
    mutationKey: ["createProject"],
    mutationFn: () => createProject(createProjectRequest),
  });
}
