import type { CreateTaskRequest } from "./Tasks.d.ts";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createTask } from "./taskApi.ts";
import { taskKeys } from "./taskQueryKeys.ts";
export function useCreateTask(createTaskRequest: CreateTaskRequest) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["createTask"],
    mutationFn: () => createTask(createTaskRequest),
    onSuccess: (newTask) => {
      queryClient.invalidateQueries({ queryKey: taskKeys.all });
      queryClient.setQueryData(taskKeys.detail(newTask.id), newTask);
    },
  });
}
