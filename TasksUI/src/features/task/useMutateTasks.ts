import type { CreateTaskRequest } from "./Tasks.d.ts";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { tasksApi } from "./taskApi.ts";
import { taskKeys } from "./taskQueryKeys.ts";

export function useCreateTask(createTaskRequest: CreateTaskRequest) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["createTask"],
    mutationFn: () => tasksApi.create(createTaskRequest),
    onSuccess: (newTask) => {
      queryClient.invalidateQueries({ queryKey: taskKeys.all });
      queryClient.setQueryData(taskKeys.detail(newTask.id), newTask);
    },
  });
}
