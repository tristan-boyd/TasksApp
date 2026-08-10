import { useParams } from "react-router";
import { useGetProject, useGetTasksByProjectId } from "./useQueryProjects";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useState } from "react";
import CreateNewTaskForm from "./createNewTaskForm";

function ProjectPage() {
  const { projectId } = useParams<{ projectId: string }>();
  const [showCreateNewTask, setShowCreateNewTask] = useState(false);

  const { data, isPending, isError, error } = useGetProject(projectId);
  const {
    data: tasksData,
    isPending: tasksPending,
    isError: tasksError,
    error: tasksErrorObj,
  } = useGetTasksByProjectId(projectId);

  return (
    <>
      <h1>Project Page </h1>
      {!isPending && !isError && data ? (
        <>
          <p>Project Page for {data.name ?? "Unnamed Project"} </p>
          <p>Description: {data.description ?? "No description"}</p>
        </>
      ) : isPending ? (
        <p>Loading project...</p>
      ) : isError ? (
        <p>
          Error fetching project:{" "}
          {error instanceof Error ? error.message : String(error)}
        </p>
      ) : null}
      <h2>Tasks</h2>
      {!tasksPending && !tasksError && tasksData ? (
        <ul>
          {tasksData.map((task) => (
            <li key={task.id}>{task.name}</li>
          ))}
        </ul>
      ) : tasksPending ? (
        <p>Loading tasks...</p>
      ) : tasksError ? (
        <p>
          Error fetching tasks:{" "}
          {tasksErrorObj instanceof Error
            ? tasksErrorObj.message
            : String(tasksErrorObj)}
        </p>
      ) : null}
      {showCreateNewTask ? (
        <CreateNewTaskForm />
      ) : (
        <Button variant="outline" onClick={() => setShowCreateNewTask(true)}>
          <Plus data-icon="inline-start" />
          Add new task
        </Button>
      )}
    </>
  );
}
export default ProjectPage;
