import { Link } from "react-router";
import { useGetProjects } from "./useQueryProjects";
import { useCreateProject } from "./useMutateProjects";
import { useNavigate } from "react-router";
import AddNewComponent from "./AddNewComponent";
import { useState } from "react";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "@/components/ui/item";
import { Button } from "@/components/ui/button";

function ProjectsPage() {
  const navigate = useNavigate();
  const { data, isPending, isError, error } = useGetProjects();
  const [isAddNewOpen, setIsAddNewOpen] = useState(false);
  const createProject = useCreateProject();
  const handleCreateProject = async (newName: string) => {
    if (!newName.trim()) {
      // Todo: add UI validation
      console.warn("Attempted to create a project with an empty name.");
      return;
    }

    createProject.mutate(
      { name: newName },
      {
        onSuccess: (newProject) => navigate(`/project/${newProject.id}`),
      },
    );
  };

  return (
    <div className="flex flex-col items-center">
      <div className="mb-14">
        <h1>Projects</h1>
      </div>

      {!isPending && !isError && data ? (
        <div className="flex w-full max-w-md flex-col gap-6">
          <ul className="flex flex-col gap-3">
            {data.map((project) => (
              <li key={project.id}>
                <Item variant="outline">
                  <ItemContent>
                    <ItemTitle>{project.name || "Unnamed Project"}</ItemTitle>
                    <ItemDescription>
                      {project.description || null}
                    </ItemDescription>
                  </ItemContent>
                  <ItemActions>
                    <Button variant="outline" size="sm">
                      <Link to={`/project/${project.id}`}>View Project</Link>
                    </Button>
                  </ItemActions>
                </Item>
              </li>
            ))}
          </ul>
        </div>
      ) : isPending ? (
        <p>Loading tasks...</p>
      ) : isError ? (
        <p>
          Error fetching tasks:{" "}
          {error instanceof Error ? error.message : String(error)}
        </p>
      ) : null}
      <div className="flex w-full max-w-md flex-col mt-10">
        <AddNewComponent
          addNewDisplayName="project"
          handleAddNew={handleCreateProject}
          isOpen={isAddNewOpen}
          setIsOpen={setIsAddNewOpen}
        />
      </div>
    </div>
  );
}
export default ProjectsPage;
