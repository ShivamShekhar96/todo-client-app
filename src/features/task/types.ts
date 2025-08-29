import type { UUIDTypes } from "uuid";

export type TaskType = {
  id: number;
  title: string;
  completed: boolean;
};

export type GetTasksResponse = {
  tasks: Array<TaskType>;
};
