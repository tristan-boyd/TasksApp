import { createBrowserRouter } from "react-router";
import TaskPage from "../task/TasksPage";
import App from "../../App";
import NavBar from "../../components/NavBar";
import ProjectsPage from "../project/ProjectsPage";
import ProjectPage from "../project/ProjectPage";
import HomePage from "../home/HomePage";
import LoginPage from "../auth/LoginPage";
import RegisterPage from "../auth/RegisterPage";
import { ProtectedRoute } from "./ProtectedRoute";
import { AuthProvider } from "../../context/AuthProvider";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: AuthProvider,
    children: [
      {
        Component: NavBar,
        children: [
          { index: true, Component: App },
          { path: "/home", Component: HomePage },
          { path: "/login", Component: LoginPage },
          { path: "/register", Component: RegisterPage },
          {
            path: "/tasks",
            Component: ProtectedRoute,
            children: [{ index: true, Component: TaskPage }],
          },
          {
            path: "/projects/",
            Component: ProtectedRoute,
            children: [{ index: true, Component: ProjectsPage }],
          },
          {
            path: "/project/:projectId",
            Component: ProtectedRoute,
            children: [{ index: true, Component: ProjectPage }],
          },
        ],
      },
    ],
  },
]);
