import { useQuery } from "@tanstack/react-query";
import { fetchTasks } from "./api";

export function useGetTasks() {
  return useQuery({
    queryKey: ["tasks"],
    queryFn: fetchTasks,
  });
}
