import { useParams } from "react-router";
import { useGetProject, useGetTasksByProjectId } from "./useQueryProjects";
import AddNewComponent from "./AddNewComponent";
import { useCreateTask, useUpdateTask } from "../task/useMutateTasks";
import { useState } from "react";
import {
  TASK_STATUSES,
  type TaskItem,
  type TaskStatus,
} from "../task/tasks.types";
import TaskColumn from "./TaskColumn";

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
  const updateTask = useUpdateTask();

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

  const handleUpdateTaskStatus = (newStatus: TaskStatus, task: TaskItem) => {
    console.log(
      `attempting to update status... id: ${newStatus}, task: ${task.id}`,
    );
    updateTask.mutate({
      id: task.id,
      updateTaskRequest: {
        name: task.name,
        description: task.description,
        status: newStatus,
        order: task.order,
      },
    });
  };

  return (
    <div className="flex flex-col items-center">
      <div className="flex max-w-full flex-col">
        {!isPending && !isError && data ? (
          <div className="mb-10 w-0 min-w-full text-left">
            <h1>{data.name ?? "Unnamed Project"} </h1>
            <p>{data.description ?? "No description"}</p>
          </div>
        ) : isPending ? (
          <p>Loading project...</p>
        ) : isError ? (
          <p>
            Error fetching project:{" "}
            {error instanceof Error ? error.message : String(error)}
          </p>
        ) : null}
        {!tasksPending && !tasksError && tasksData ? (
          <div className="flex items-start gap-6 overflow-x-auto pb-4">
            {TASK_STATUSES.map((status) => (
              <TaskColumn
                key={status}
                title={status}
                taskItems={tasksData.filter((t) => t.status === status)}
                handleUpdateTaskStatus={handleUpdateTaskStatus}
              />
            ))}
          </div>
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
        <div className="flex w-full max-w-xs flex-col mt-10">
          <AddNewComponent
            addNewDisplayName="task"
            handleAddNew={handleAddNewtask}
            isOpen={isAddNewOpen}
            setIsOpen={setIsAddNewOpen}
          />
        </div>
      </div>
    </div>
  );
}
export default ProjectPage;
