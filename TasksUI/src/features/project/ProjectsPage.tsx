import { Link } from "react-router";
import { useGetProjects } from "./useQueryProjects";

function ProjectsPage() {
  const { data, isPending, isError, error } = useGetProjects();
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
      <h1>Projects Page</h1>;
      {!isPending && !isError && data ? (
        <ul>
          {data.map((project) => (
            <li key={project.id}>
              <>{project.name ?? "Unnamed Project"}</>
              <Link to={`/project/${project.id}`}>View Project</Link>
            </li>
          ))}
        </ul>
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
export default ProjectsPage;
