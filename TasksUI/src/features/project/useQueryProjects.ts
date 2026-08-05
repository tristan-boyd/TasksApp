import { useQuery } from "@tanstack/react-query";
import { fetchProjects } from "./projectApi";

export function useGetProjects() {
  return useQuery({
    queryKey: ["projects"],
    queryFn: fetchProjects,
  });
}
