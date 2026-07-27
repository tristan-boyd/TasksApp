import { useQuery } from "@tanstack/react-query";
import { fetchTasks } from "./api";

export function useTasks() {
  //Todo: clean up; remove or else implement expanded functionality
  /*   const { data, isPending, isError, error } = useQuery({
    queryKey: ["getAllTasks"], // Unique identifier for caching
    queryFn: fetchTasks,
    staleTime: 1000 * 60 * 5, // Optional; Todo: Consider data fresh for 5 minutes
  });
  if (isError) {
    console.error("Error fetching tasks:", error);
    return null;
  }
  if (!isPending) {
    return data;
  } */

  return useQuery({
    queryKey: ["tasks"],
    queryFn: fetchTasks,
  });
}
