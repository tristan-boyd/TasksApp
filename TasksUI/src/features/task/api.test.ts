import { expect, vi, describe, beforeEach, afterEach, it } from "vitest";
import { fetchTasks } from "./api";
import type { TaskItem } from "./Tasks";

const mockTasks: TaskItem[] = [
  {
    id: "1",
    name: "Task 1",
    description: "Description 1",
    isComplete: false,
    createdAt: new Date(),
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

    const result = await fetchTasks();

    expect(result).toEqual(mockTasks);
  });

  it("on a failed response throws an error", async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: false,
      status: 500,
    } as Response);

    await expect(fetchTasks()).rejects.toThrow("Failed to fetch tasks: 500");
  });

  // TODO: Fix; fails, returns "undefined/Task", not "http://localhost:5000/Task"
  /*   it("calls the correct URL", async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      status: 200,
      json: () => Promise.resolve([]),
    } as Response);

    await fetchTasks();

    expect(fetch).toHaveBeenCalledWith("http://localhost:5000/Task");
  }); */
});
