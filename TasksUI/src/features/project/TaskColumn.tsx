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
import StatusBadge from "@/components/StatusBadge";
import {
  TASK_STATUSES,
  type TaskItem,
  type TaskStatus,
} from "../task/tasks.types";

interface props {
  title: string;
  taskItems: TaskItem[];
  handleUpdateTaskStatus: (newStatus: TaskStatus, task: TaskItem) => void;
}

function TaskColumn({ title, taskItems, handleUpdateTaskStatus }: props) {
  return (
    <div className="flex flex-col">
      <h2>{title}</h2>
      <div className="flex w-full max-w-md flex-col gap-6">
        <ul className="flex flex-col gap-3">
          {taskItems
            .toSorted((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime())
            .map((task) => (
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
    </div>
  );
}
export default TaskColumn;
