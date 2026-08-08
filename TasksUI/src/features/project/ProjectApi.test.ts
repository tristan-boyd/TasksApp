import { expect, vi, describe, beforeEach, afterEach, it } from "vitest";
import {
  useCreateProject,
  useFetchProject,
  useFetchProjects,
  useFetchTasksByProjectId,
} from "./projectApi";
import type { CreateProjectRequest, Project } from "./Project";

const mockProjects: Project[] = [
  {
    id: "1",
    name: "Project 1",
    description: "Description 1",
    createdAt: new Date(),
    tasks: [],
  },
];
const mockProject: Project = {
  id: "1",
  name: "Project 1",
  description: "Description 1",
  createdAt: new Date(),
  tasks: [],
};
const mockCreateProjectRequest: CreateProjectRequest = {
  name: "test project name",
  description: "test project description",
};

describe("fetchProject", () => {
  beforeEach(() => {
    vi.stubEnv("VITE_API_URL", "http://localhost:5000");
    vi.stubGlobal("fetch", vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it("on a successful response returns parsed project", async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      status: 200,
      json: () => Promise.resolve(mockProject),
    } as Response);

    const result = await useFetchProject("1");

    expect(result).toEqual(mockProject);
  });
  it("on a failed response throws an error", async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: false,
      status: 404,
    } as Response);

    await expect(useFetchProject("1")).rejects.toThrow(
      "Failed to fetch project 1: 404",
    );
  });

  it("calls the correct URL", async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      status: 200,
      json: () => Promise.resolve({}),
    } as Response);
    const projectId = "test-project-id";

    await useFetchProject(projectId);

    expect(fetch).toHaveBeenCalledWith(
      `http://localhost:5000/project/${projectId}`,
    );
  });
});

describe("fetchTasksByProjectId", () => {
  beforeEach(() => {
    vi.stubEnv("VITE_API_URL", "http://localhost:5000");
    vi.stubGlobal("fetch", vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it("on a successful response returns parsed tasks", async () => {
    const mockTasks = [
      { id: "1", title: "Task 1", completed: false },
      { id: "2", title: "Task 2", completed: true },
    ];

    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      status: 200,
      json: () => Promise.resolve(mockTasks),
    } as Response);

    const result = await useFetchTasksByProjectId("1");

    expect(result).toEqual(mockTasks);
  });

  it("on a failed response throws an error", async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: false,
      status: 500,
    } as Response);

    await expect(useFetchTasksByProjectId("1")).rejects.toThrow(
      "Failed to fetch tasks for project 1: 500",
    );
  });

  it("calls the correct URL", async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      status: 200,
      json: () => Promise.resolve([]),
    } as Response);

    const projectId = "test-project-id";
    await useFetchTasksByProjectId(projectId);

    expect(fetch).toHaveBeenCalledWith(
      `http://localhost:5000/project/${projectId}/tasks`,
    );
  });
});

describe("fetchProjects", () => {
  beforeEach(() => {
    vi.stubEnv("VITE_API_URL", "http://localhost:5000");
    vi.stubGlobal("fetch", vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it("on a successful response returns parsed projects", async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      status: 200,
      json: () => Promise.resolve(mockProjects),
    } as Response);

    const result = await useFetchProjects();

    expect(result).toEqual(mockProjects);
  });

  it("on a failed response throws an error", async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: false,
      status: 500,
    } as Response);

    await expect(useFetchProjects()).rejects.toThrow(
      "Failed to fetch projects: 500",
    );
  });

  it("calls the correct URL", async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      status: 200,
      json: () => Promise.resolve([]),
    } as Response);

    await useFetchProjects();

    expect(fetch).toHaveBeenCalledWith("http://localhost:5000/project");
  });
});

describe("createProject", () => {
  beforeEach(() => {
    vi.stubEnv("VITE_API_URL", "http://localhost:5000");
    vi.stubGlobal("fetch", vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it("calls the correct URL", async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      status: 200,
      json: () => Promise.resolve({}),
    } as Response);

    await useCreateProject(mockCreateProjectRequest);
    expect(fetch).toHaveBeenCalledWith(
      "http://localhost:5000/project",
      expect.anything(),
    );
  });
  it("on a successful request returns project", async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      status: 200,
      json: () => Promise.resolve(mockProject),
    } as Response);

    const result = await useCreateProject(mockCreateProjectRequest);

    expect(result).toEqual(mockProject);
  });

  it("on a failed response throws an error", async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: false,
      status: 500,
    } as Response);

    await expect(useCreateProject(mockCreateProjectRequest)).rejects.toThrow(
      "Failed to create project: 500",
    );
  });
});
