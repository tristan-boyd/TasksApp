import { useMutation, useQueryClient } from "@tanstack/react-query";
import { projectsApi } from "./projectApi";
import type { CreateProjectRequest } from "./project.types";
import { projectKeys } from "./projectQueryKeys";

export function useCreateProject() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (createProjectRequest: CreateProjectRequest) =>
      projectsApi.create(createProjectRequest),
    onSuccess: (newProject) => {
      queryClient.invalidateQueries({ queryKey: projectKeys.all });
      queryClient.setQueryData(projectKeys.detail(newProject.id), newProject);
    },
  });
}
