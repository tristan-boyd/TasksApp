import { useParams } from "react-router";
import { useGetProject } from "./useQueryProjects";

function ProjectPage() {
  const { projectId } = useParams<{ projectId: string }>();

  const { data, isPending, isError, error } = useGetProject(projectId);
  console.log(
    "isPending:",
    isPending,
    "isError:",
    isError,
    "Fetched projects:",
    data,
  );

  return (
    <>
      <h1>Project Page </h1>
      {!isPending && !isError && data ? (
        <>
          <p>Project Page for {data.name ?? "Unnamed Project"} </p>
          <p>Description: {data.description ?? "No description"}</p>
        </>
      ) : isPending ? (
        <p>Loading tasks...</p>
      ) : isError ? (
        <p>
          Error fetching tasks:{" "}
          {error instanceof Error ? error.message : String(error)}
        </p>
      ) : null}
    </>
  );
}
export default ProjectPage;
