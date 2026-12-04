import { useMutation, useQueryClient } from "@tanstack/react-query";
import { projectsApi } from "./projectApi";
import type {
  CreateProjectRequest,
  UpdateProjectRequest,
} from "./project.types";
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

export function useUpdateProject() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      updateProjectRequest: updateProjectRequest,
    }: {
      id: string;
      updateProjectRequest: UpdateProjectRequest;
    }) => projectsApi.update(id, updateProjectRequest),
    onSuccess: (updatedProject) => {
      queryClient.invalidateQueries({ queryKey: projectKeys.all });
      queryClient.setQueryData(
        projectKeys.detail(updatedProject.id),
        updatedProject,
      );
    },
  });
}
