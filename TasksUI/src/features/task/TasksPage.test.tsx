import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HttpResponse, http } from "msw";
import { setupServer } from "msw/node";
import { afterAll, afterEach, beforeAll, describe, expect, it } from "vitest";
import TasksPage from "./TasksPage";
import type { TaskItem } from "./Tasks.d.ts";

const mockTasks: TaskItem[] = [
  {
    id: "1",
    name: "Task 1",
    description: "Description 1",
    isComplete: false,
    createdAt: new Date(),
  },
];

const server = setupServer(
  http.get("*/task", () => HttpResponse.json(mockTasks)),
);

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

function renderWithClient(ui: React.ReactElement) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(
    <QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>,
  );
}

// TODO: Fix; currently failing as it fails to call the tasks properly.
describe("TasksPage", () => {
  it("renders tasks when data is fetched successfully", async () => {
    renderWithClient(<TasksPage />);

    expect(await screen.findByText("Task 1")).toBeInTheDocument();
  });
});
