import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HttpResponse, delay, http } from "msw";
import { setupServer } from "msw/node";
import {
  afterAll,
  afterEach,
  beforeAll,
  describe,
  expect,
  it,
  vi,
} from "vitest";
import { createMemoryRouter, RouterProvider } from "react-router";
import ProjectsPage from "./ProjectsPage";
import type { Project } from "./project.types";
import { AuthProvider } from "@/features/auth/AuthProvider";

const defaultProjectName = "default project name";
function createProject(overrides: Partial<Project> = {}): Project {
  return {
    id: "1",
    name: "Test Project",
    description: "",
    tasks: [],
    createdAt: new Date(),
    ...overrides,
  };
}

const server = setupServer(
  http.get("*/projects", () =>
    HttpResponse.json([createProject({ name: defaultProjectName })]),
  ),
);

const mockNavigate = vi.fn();
vi.mock("react-router", async () => {
  const actual = await vi.importActual("react-router");
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

beforeAll(() => server.listen());
afterEach(() => {
  server.resetHandlers();
  cleanup();
});
afterAll(() => server.close());

function renderWithClientAndAuthProvider(ui: React.ReactElement) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  const router = createMemoryRouter([
    {
      path: "/",
      Component: AuthProvider,
      children: [{ index: true, element: ui }],
    },
  ]);
  return render(
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
  );
}

describe("ProjectsPage", () => {
  it("renders projects when data is fetched successfully", async () => {
    renderWithClientAndAuthProvider(<ProjectsPage />);

    expect(await screen.findByText(defaultProjectName)).toBeInTheDocument();
  });

  it("renders multiple projects when server returns multiple projects", async () => {
    const firstProjectName = "first of two projects";
    const secondProjectName = "second of two projects";
    server.use(
      http.get("*/projects", () =>
        HttpResponse.json([
          createProject({ name: firstProjectName }),
          createProject({ name: secondProjectName }),
        ]),
      ),
    );
    renderWithClientAndAuthProvider(<ProjectsPage />);

    expect(await screen.findByText(firstProjectName)).toBeInTheDocument();
    expect(await screen.findByText(secondProjectName)).toBeInTheDocument();
  });

  it("renders default unnamed project name if project name is empty", async () => {
    server.use(
      http.get("*/projects", () =>
        HttpResponse.json([createProject({ name: "" })]),
      ),
    );
    renderWithClientAndAuthProvider(<ProjectsPage />);

    expect(await screen.findByText("Unnamed Project")).toBeInTheDocument();
  });

  it("renders no projects when the server returns an empty list", async () => {
    server.use(http.get("*/projects", () => HttpResponse.json([])));

    renderWithClientAndAuthProvider(<ProjectsPage />);

    await waitFor(() =>
      expect(screen.queryByText("Loading tasks...")).not.toBeInTheDocument(),
    );
    expect(screen.queryByRole("listitem")).not.toBeInTheDocument();
    expect(screen.queryByText(defaultProjectName)).not.toBeInTheDocument();
  });

  it("shows error message when server returns 500", async () => {
    server.use(
      http.get("*/projects", () => HttpResponse.json(null, { status: 500 })),
    );

    renderWithClientAndAuthProvider(<ProjectsPage />);

    await waitFor(() =>
      expect(
        screen.getByText("Error fetching tasks:", { exact: false }),
      ).toBeInTheDocument(),
    );
  });

  it("renders loading text when waiting for server", async () => {
    (server.use(
      http.get("*/projects", async () => {
        await delay(500);
        return HttpResponse.json([createProject({ name: defaultProjectName })]);
      }),
    ),
      renderWithClientAndAuthProvider(<ProjectsPage />));

    expect(await screen.findByText("Loading tasks...")).toBeInTheDocument();
  });

  // Todo: make tests for:
  //  it("posts correct request when user creates new project", async () => {}
  //  it("doesn't post to server when creates new project with empty project name", async () => {}
  //  it("page error upon new project server error", async () => {}
  // also post on enter when in input field, cancel new field - should be in addnewcomponent itself?
});
