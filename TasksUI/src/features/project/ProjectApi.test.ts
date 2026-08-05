import { expect, vi, describe, beforeEach, afterEach, it } from "vitest";
import { fetchProjects } from "./projectApi";
import type { Project } from "./Project";

const mockProjects: Project[] = [
  {
    id: "1",
    name: "Project 1",
    description: "Description 1",
    createdAt: new Date(),
    tasks: [],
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
      json: () => Promise.resolve(mockProjects),
    } as Response);

    const result = await fetchProjects();

    expect(result).toEqual(mockProjects);
  });

  it("on a failed response throws an error", async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: false,
      status: 500,
    } as Response);

    await expect(fetchProjects()).rejects.toThrow(
      "Failed to fetch projects: 500",
    );
  });

  it("calls the correct URL", async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      status: 200,
      json: () => Promise.resolve([]),
    } as Response);

    await fetchProjects();

    expect(fetch).toHaveBeenCalledWith("http://localhost:5000/project");
  });
});
