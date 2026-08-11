import { useMutation } from "@tanstack/react-query";
import { createProject } from "./projectApi";
import type { CreateProjectRequest } from "./Project";

// TODO: Add query use
export function useCreateProject() {
  return useMutation({
    mutationKey: ["createProject"],
    mutationFn: (createProjectRequest: CreateProjectRequest) =>
      createProject(createProjectRequest),
  });
}
