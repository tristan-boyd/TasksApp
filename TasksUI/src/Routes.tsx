import { createBrowserRouter } from "react-router";
import TaskPage from "./features/task/TasksPage";
import App from "./App";
import NavBar from "./components/NavBar";
import ProjectsPage from "./features/project/ProjectsPage";
import ProjectPage from "./features/project/ProjectPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: NavBar,
    children: [
      { index: true, Component: App },
      { path: "/tasks", Component: TaskPage },
      { path: "/projects/", Component: ProjectsPage },
      { path: "/project/:projectId", Component: ProjectPage },
    ],
  },
]);
