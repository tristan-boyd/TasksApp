import { useQuery } from "@tanstack/react-query";
import { tasksApi } from "./taskApi";

export function useGetTasks() {
  return useQuery({
    queryKey: ["tasks"],
    queryFn: tasksApi.getAll,
  });
}
