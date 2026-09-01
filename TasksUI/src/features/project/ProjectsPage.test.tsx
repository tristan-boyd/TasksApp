import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HttpResponse, http } from "msw";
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
import { AuthProvider } from "@/context/AuthProvider";

const mockProjects: Project[] = [
  {
    id: "1",
    name: "project 1",
    description: "test description",
    tasks: [],
    createdAt: new Date(),
  },
];
const server = setupServer(
  http.get("*/projects", () => HttpResponse.json(mockProjects)),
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
afterEach(() => server.resetHandlers());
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

    expect(await screen.findByText(mockProjects[0].name)).toBeInTheDocument();
  });
});
