import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HttpResponse, http } from "msw";
import { setupServer } from "msw/node";
import { afterAll, afterEach, beforeAll, describe, expect, it } from "vitest";
import TasksPage from "./TasksPage";
import type { TaskItem } from "./tasks.types.ts";

const mockTasks: TaskItem[] = [
  {
    id: "1",
    name: "Task 1",
    description: "Description 1",
    createdAt: new Date(),
    updatedAt: new Date(),
    projectId: "randomUuid",
    status: "Backlog",
    order: undefined,
  },
];

const server = setupServer(
  http.get("*/tasks", () => HttpResponse.json(mockTasks)),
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

describe("TasksPage", () => {
  it("renders tasks when data is fetched successfully", async () => {
    renderWithClient(<TasksPage />);

    expect(await screen.findByText(mockTasks[0].name)).toBeInTheDocument();
  });
});
