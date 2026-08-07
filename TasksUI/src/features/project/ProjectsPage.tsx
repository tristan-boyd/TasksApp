import { Link } from "react-router";
import { useGetProjects } from "./useQueryProjects";
import { Button } from "../../components/ui/button";
import { useState } from "react";
import { InputGroup, InputGroupInput } from "@/components/ui/input-group";
import { Plus } from "lucide-react";
import { createProject } from "./projectApi";
import { useNavigate } from "react-router";
import { use } from "react";

function ProjectsPage() {
  const { data, isPending, isError, error } = useGetProjects();
  const [showCreateNewProject, setShowCreateNewProject] = useState(false);
  const [newProjectName, setNewProjectName] = useState("");
  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      handleCreateProject();
    }
  };
  const handleCreateProject = () => {
    console.log("Create project button clicked!");
    if (!newProjectName.trim()) {
      console.warn(
        "TODO: ADD VALIDATION; Attempted to create a project with an empty name.",
      );
      return;
    }
    // TODO: read up about use() hook practices and approaches
    // TODO: error boundaries
    console.log("attempting to create project...");
    var project = use(
      createProject({
        name: newProjectName,
        description: "A new project",
      }),
    );
    console.log("project created");
    useNavigate()(`/project/${project.id}`);
    console.log("navigating...");
  };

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
      {showCreateNewProject ? (
        <>
          <InputGroup className="max-w-xs">
            <InputGroupInput
              placeholder="Enter project name"
              onKeyDown={handleKeyDown}
              onChange={(e) => setNewProjectName(e.target.value)}
            />
          </InputGroup>
          <div>
            <Button variant="outline" onClick={handleCreateProject}>
              Create project
            </Button>
            <Button
              variant="ghost"
              onClick={() => setShowCreateNewProject(false)}
            >
              X
            </Button>
          </div>
        </>
      ) : (
        <Button variant="outline" onClick={() => setShowCreateNewProject(true)}>
          <Plus data-icon="inline-start" />
          Add new project
        </Button>
      )}
    </>
  );
}
export default ProjectsPage;
