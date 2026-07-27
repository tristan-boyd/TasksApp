import { createBrowserRouter } from "react-router";
import TaskPage from "./features/task/TasksPage";
import App from "./App";
import NavBar from "./components/NavBar";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: NavBar,
    children: [
      { index: true, Component: App },
      { path: "/tasks", Component: TaskPage },
    ],
  },
]);
