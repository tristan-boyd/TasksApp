import { cn } from "@/lib/utils";
import { LoaderIcon } from "lucide-react";

function Spinner({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <LoaderIcon
      role="status"
      aria-label="Loading"
      className={cn("size-4 animate-spin", className)}
      {...props}
    />
  );
}

interface LoadingOverlayProps {
  message?: string;
}

function LoadingOverlay({ message }: LoadingOverlayProps) {
  return (
    <div
      className={cn(
        "fixed inset-0",
        "z-[9999]",
        "flex flex-col items-center justify-center gap-3",
        "bg-background/60 backdrop-blur-sm",
      )}
      role="alert"
      aria-busy="true"
    >
      <Spinner />
      {message && (
        <p className="text-sm font-medium text-muted-foreground whitespace-pre-line">
          {message}
        </p>
      )}
    </div>
  );
}
export default LoadingOverlay;
