import { createBrowserRouter } from "react-router";
import Task from "../features/task/Task";

export const router = createBrowserRouter([
  {
    path: "/tasks",
    Component: Task,
  },
]);
