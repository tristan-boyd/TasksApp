import { useQuery } from "@tanstack/react-query";
import { fetchTasks } from "./taskApi";

export function useGetTasks() {
  return useQuery({
    queryKey: ["tasks"],
    queryFn: fetchTasks,
  });
}
