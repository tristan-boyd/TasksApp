import { createBrowserRouter } from "react-router";
import TaskPage from "@/features/task/TasksPage";
import ProjectsPage from "@/features/project/ProjectsPage";
import ProjectPage from "@/features/project/ProjectPage";
import HomePage from "@/features/home/HomePage";
import LoginPage from "@/features/auth/LoginPage";
import RegisterPage from "@/features/auth/RegisterPage";
import { ProtectedRoute } from "./ProtectedRoute";
import ArticlePage from "@/features/article/ArticlePage";
import { AuthProvider } from "../../features/auth/AuthProvider";
import NavBar from "../navigation/NavBar";
import { RouteError } from "./RouteError";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: AuthProvider,
    errorElement: <RouteError />,
    children: [
      {
        Component: NavBar,
        children: [
          { index: true, path: "/", Component: HomePage },
          { path: "/articles/*", Component: ArticlePage },
          { path: "/login", Component: LoginPage },
          { path: "/register", Component: RegisterPage },
          {
            path: "/tasks",
            Component: ProtectedRoute,
            errorElement: <RouteError />,
            children: [{ index: true, Component: TaskPage }],
          },
          {
            path: "/projects/",
            Component: ProtectedRoute,
            errorElement: <RouteError />,
            children: [{ index: true, Component: ProjectsPage }],
          },
          {
            path: "/project/:projectId",
            Component: ProtectedRoute,
            errorElement: <RouteError />,
            children: [{ index: true, Component: ProjectPage }],
          },
        ],
      },
    ],
  },
]);
