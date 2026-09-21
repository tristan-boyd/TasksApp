import type {
  CreateTaskRequest,
  TaskItem,
  UpdateTaskRequest,
} from "./tasks.types.ts";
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

export function useUpdateTask() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      updateTaskRequest,
    }: {
      id: string;
      updateTaskRequest: UpdateTaskRequest;
    }) => tasksApi.update(id, updateTaskRequest),
    onSuccess: (updatedTask) => {
      queryClient.setQueryData(taskKeys.detail(updatedTask.id), updatedTask);
      queryClient.setQueryData<TaskItem[]>(
        taskKeys.list({ projectId: updatedTask.projectId }),
        (existingTasks) =>
          existingTasks
            ? existingTasks.map((task) =>
                task.id === updatedTask.id ? updatedTask : task,
              )
            : [updatedTask],
      );
    },
  });
}
