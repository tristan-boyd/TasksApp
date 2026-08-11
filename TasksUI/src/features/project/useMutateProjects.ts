import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createProject } from "./projectApi";
import type { CreateProjectRequest } from "./Project";
import { projectKeys } from "./projectQueryKeys";

export function useCreateProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (createProjectRequest: CreateProjectRequest) =>
      createProject(createProjectRequest),
    onSuccess: (newProject) => {
      queryClient.invalidateQueries({ queryKey: projectKeys.all });
      queryClient.setQueryData(projectKeys.detail(newProject.id), newProject);
    },
  });
}
