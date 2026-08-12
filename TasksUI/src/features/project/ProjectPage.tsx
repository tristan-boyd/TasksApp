import { useParams } from "react-router";
import { useGetProject, useGetTasksByProjectId } from "./useQueryProjects";
import AddNewComponent from "./AddNewComponent";
import { useCreateTask } from "../task/useMutateTasks";
import { useState } from "react";

function ProjectPage() {
  const { projectId } = useParams<{ projectId: string }>();
  const { data, isPending, isError, error } = useGetProject(projectId);
  const [isAddNewOpen, setIsAddNewOpen] = useState(false);
  const {
    data: tasksData,
    isPending: tasksPending,
    isError: tasksError,
    error: tasksErrorObj,
  } = useGetTasksByProjectId(projectId);
  const createTask = useCreateTask();

  const handleAddNewtask = (newTaskName: string) => {
    if (!projectId) {
      // TODO: consider how to best handle missing project ID.
      throw Error(
        "Failed to create task for project because of missing project ID",
      );
    }
    createTask.mutate(
      { name: newTaskName, projectId: projectId },
      { onSuccess: () => setIsAddNewOpen(false) },
    );
  };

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
      <AddNewComponent
        addNewDisplayName="task"
        handleAddNew={handleAddNewtask}
        isOpen={isAddNewOpen}
        setIsOpen={setIsAddNewOpen}
      />
    </>
  );
}
export default ProjectPage;
