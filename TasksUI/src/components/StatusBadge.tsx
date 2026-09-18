import type { ComponentProps } from "react";
import { cn } from "cn";
import { Badge } from "@/components/ui/badge";
import type { TaskStatus } from "@/features/task/tasks.types";

interface StatusBadgeProps
  extends Omit<ComponentProps<typeof Badge>, "children" | "variant"> {
  status: TaskStatus;
}

// "Backlog", "InProgress", "Completed"

function StatusBadge({ status, className, ...props }: StatusBadgeProps) {
  const statusClassName =
    status == "Backlog"
      ? "bg-sky-50 text-sky-700 dark:bg-sky-950 dark:text-sky-300"
      : status == "InProgress"
        ? "bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300"
        : "bg-gray-50 text-gray-700 dark:bg-gray-950 dark:text-gray-300";
  return (
    <Badge className={cn(statusClassName, className)} {...props}>
      {status}
    </Badge>
  );
}
export default StatusBadge;
