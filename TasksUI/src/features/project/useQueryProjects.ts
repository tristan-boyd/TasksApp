import { useQuery } from "@tanstack/react-query";
import { fetchProjects } from "./api";

export function useGetProjects() {
  return useQuery({
    queryKey: ["projects"],
    queryFn: fetchProjects,
  });
}
