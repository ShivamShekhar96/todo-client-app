import { useState } from "react";
import type { TaskType } from "./types";
import {
  useAddTaskMutation,
  useGetTasksQuery,
  useUpdateTaskMutation,
  useUpdateTaskStatusMutation,
} from "./taskApi";

// const SAMPLE_TASKS = [{ id: "", title: "ABC", completed: true }];

interface AddTask {
  addTask: any;
}

const AddTask: React.FC<AddTask> = ({ addTask }) => {
  const [taskData, setTaskData] = useState<{ title: string }>({ title: "" });

  return (
    <div style={{ display: "flex" }}>
      <input
        placeholder="title"
        onChange={(e) => {
          setTaskData({ ...taskData, title: e.target.value });
        }}
      />
      <button onClick={() => addTask(taskData)}>Add Task</button>
    </div>
  );
};
const Task = () => {
  const { data: tasks } = useGetTasksQuery();
  const [addTask] = useAddTaskMutation();
  const [updateTaskStatus] = useUpdateTaskStatusMutation();
  const [updateTask] = useUpdateTaskMutation();

  return (
    <div>
      <h1>Tasks List</h1>
      <AddTask addTask={addTask} />
      <div style={{ display: " flex" }}>
        <div>ID</div>
        <div>Title</div>
        <div>Status</div>
      </div>
      {tasks?.tasks.map((task: TaskType) => {
        return (
          <div style={{ display: "flex" }}>
            <div>{task.id}</div>
            <div>{task.title}</div>
            <div>{task.completed ? "Completed" : "Pending"}</div>
            {/* <button
              onChange={() => {
                updateTask({ title: task.completed, id: task.id });
              }}
            >
              Change Status
            </button> */}
            <button
              onClick={() => {
                updateTaskStatus({ completed: !task.completed, id: task.id });
              }}
            >
              Change Status
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default Task;
