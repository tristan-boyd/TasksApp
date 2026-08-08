import { useQuery } from "@tanstack/react-query";
import { useFetchTasks } from "./taskApi";

export function useGetTasks() {
  return useQuery({
    queryKey: ["tasks"],
    queryFn: useFetchTasks,
  });
}
