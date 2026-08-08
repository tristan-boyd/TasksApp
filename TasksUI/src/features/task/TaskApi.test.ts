import { expect, vi, describe, beforeEach, afterEach, it } from "vitest";
import { useFetchTasks } from "./taskApi";
import type { TaskItem } from "./Tasks";

const mockTasks: TaskItem[] = [
  {
    id: "1",
    name: "Task 1",
    description: "Description 1",
    isComplete: false,
    createdAt: new Date(),
    projectId: "randomUuid",
    status: "Backlog",
  },
];

describe("fetchTasks", () => {
  beforeEach(() => {
    vi.stubEnv("VITE_API_URL", "http://localhost:5000");
    vi.stubGlobal("fetch", vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it("on a successful response returns parsed tasks", async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      status: 200,
      json: () => Promise.resolve(mockTasks),
    } as Response);

    const result = await useFetchTasks();

    expect(result).toEqual(mockTasks);
  });

  it("on a failed response throws an error", async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: false,
      status: 500,
    } as Response);

    await expect(useFetchTasks()).rejects.toThrow("Failed to fetch tasks: 500");
  });

  it("calls the correct URL", async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      status: 200,
      json: () => Promise.resolve([]),
    } as Response);

    await useFetchTasks();

    expect(fetch).toHaveBeenCalledWith("http://localhost:5000/task");
  });
});
