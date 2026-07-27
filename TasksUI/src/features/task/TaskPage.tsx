import { useTasks } from "./useTasks";

function TaskPage() {
  const { data, isPending, isError, error } = useTasks();
  console.log(
    "isPending:",
    isPending,
    "isError:",
    isError,
    "Fetched tasks:",
    data,
  );

  return (
    <>
      <h1>Task Page</h1>
      {!isPending && !isError && data ? (
        <ul>
          {data.map((task) => (
            <li key={task.id}>{task.name}</li>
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
    </>
  );
}

export default TaskPage;
