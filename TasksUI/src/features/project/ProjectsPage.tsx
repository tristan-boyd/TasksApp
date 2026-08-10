import { Link } from "react-router";
import { useGetProjects } from "./useQueryProjects";
import { useCreateProject } from "./projectApi";
import { useNavigate } from "react-router";
import AddNewComponent from "./AddNewComponent";

function ProjectsPage() {
  const navigate = useNavigate();
  const { data, isPending, isError, error } = useGetProjects();
  const handleCreateProject = async (newName: string) => {
    if (!newName.trim()) {
      console.warn(
        "TODO: ADD UI VALIDATION; Attempted to create a project with an empty name.",
      );
      return;
    }
    var project = await useCreateProject({
      name: newName,
    });
    navigate(`/project/${project.id}`);
  };

  return (
    <>
      <h1>Projects Page</h1>;
      {!isPending && !isError && data ? (
        <ul>
          {data.map((project) => (
            <li key={project.id}>
              <>{project.name ?? "Unnamed Project"}</>{" "}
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
      <AddNewComponent
        addNewDisplayName="Project"
        handleAddNew={handleCreateProject}
      />
    </>
  );
}
export default ProjectsPage;
