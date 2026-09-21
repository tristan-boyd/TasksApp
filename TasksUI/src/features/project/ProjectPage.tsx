import { useParams } from "react-router";
import { useGetProject, useGetTasksByProjectId } from "./useQueryProjects";
import AddNewComponent from "./AddNewComponent";
import { useCreateTask, useUpdateTask } from "../task/useMutateTasks";
import { useState } from "react";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "@/components/ui/item";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { TaskItem, TaskStatus } from "../task/tasks.types";
import StatusBadge from "@/components/StatusBadge";

const TASK_STATUSES: TaskStatus[] = ["Backlog", "InProgress", "Completed"];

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
        isComplete: task.isComplete,
        status: newStatus,
      },
    });
  };

  return (
    <div className="place-items-center">
      {!isPending && !isError && data ? (
        <div className="mb-6">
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
      <div className="mb-4">
        <h2>Tasks</h2>
      </div>
      {!tasksPending && !tasksError && tasksData ? (
        <div className="flex w-full max-w-md flex-col gap-6">
          <ul className="flex flex-col gap-3">
            {tasksData.map((task) => (
              <li key={task.id}>
                <Item variant="outline">
                  <ItemContent>
                    <ItemTitle>{task.name || "Unnamed task"}</ItemTitle>
                    <ItemDescription>
                      {task.description || "No description"}
                    </ItemDescription>
                  </ItemContent>
                  <ItemActions>
                    <DropdownMenu>
                      <DropdownMenuTrigger
                        render={
                          <StatusBadge
                            status={task.status}
                            render={<button type="button" />}
                          />
                        }
                      />
                      <DropdownMenuContent
                        align="start"
                        className="w-auto min-w-0"
                      >
                        <DropdownMenuGroup className="flex flex-col gap-2">
                          {TASK_STATUSES.map((status) => (
                            <DropdownMenuItem
                              key={status}
                              onClick={() =>
                                handleUpdateTaskStatus(status, task)
                              }
                              render={<StatusBadge status={status} />}
                            />
                          ))}
                        </DropdownMenuGroup>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </ItemActions>
                </Item>
              </li>
            ))}
          </ul>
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
  );
}
export default ProjectPage;
