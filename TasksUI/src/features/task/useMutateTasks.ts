import type { CreateTaskRequest } from "./Tasks.d.ts";
import { useMutation } from "@tanstack/react-query";
import { createTask } from "./taskApi.ts";

export function useCreateTask(createTaskRequest: CreateTaskRequest) {
  return useMutation({
    mutationKey: ["createTask"],
    mutationFn: () => createTask(createTaskRequest),
  });
}
