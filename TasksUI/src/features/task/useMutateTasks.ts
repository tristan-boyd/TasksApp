import type { CreateTaskRequest, TaskItem } from "./tasks.types.ts";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { tasksApi } from "./taskApi.ts";
import { taskKeys } from "./taskQueryKeys.ts";

export function useCreateTask() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (createTaskRequest: CreateTaskRequest) =>
      tasksApi.create(createTaskRequest),
    onSuccess: (newTask) => {
      queryClient.invalidateQueries({ queryKey: taskKeys.all });
      queryClient.setQueryData(taskKeys.detail(newTask.id), newTask);
      queryClient.setQueryData<TaskItem[]>(
        taskKeys.list({ projectId: newTask.projectId }),
        (existingTasks) =>
          existingTasks ? [...existingTasks, newTask] : [newTask],
      );
    },
  });
}
