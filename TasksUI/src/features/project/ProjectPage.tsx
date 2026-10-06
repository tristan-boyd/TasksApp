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
import EditableText from "./EditableText";
import { useUpdateProject } from "./useMutateProjects";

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
  const updateProject = useUpdateProject();

  const getValidProjectId = (projectId: string | undefined): string => {
    if (!projectId) {
      // TODO: consider how to best handle missing project ID.
      throw Error(
        "Failed to create task for project because of missing project ID",
      );
    }
    return projectId;
  };

  const handleAddNewtask = (newTaskName: string) => {
    const validProjectId = getValidProjectId(projectId);
    createTask.mutate(
      { name: newTaskName, projectId: validProjectId },
      { onSuccess: () => setIsAddNewOpen(false) },
    );
  };

  const handleUpdateProjectName = (newName: string) => {
    const validProjectId = getValidProjectId(projectId);
    if (!newName) {
      // Todo: add UI for invalid name
      return;
    }
    updateProject.mutate({
      id: validProjectId,
      udpateProjectRequest: {
        name: newName,
        description: data?.description ?? "",
      },
    });
  };

  const handleUpdateProjectDescription = (newDescription: string) => {
    const validProjectId = getValidProjectId(projectId);
    updateProject.mutate({
      id: validProjectId,
      udpateProjectRequest: {
        name: data?.name ?? "",
        description: newDescription,
      },
    });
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
            <h1>
              <EditableText
                value={data.name ?? "Unnamed Project"}
                onSave={handleUpdateProjectName}
              />
            </h1>
            {data.description ? (
              <p>
                <EditableText
                  value={data.description}
                  onSave={handleUpdateProjectDescription}
                />
              </p>
            ) : (
              <em>
                <EditableText
                  value={"Add a project description"}
                  onSave={handleUpdateProjectDescription}
                />
              </em>
            )}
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
