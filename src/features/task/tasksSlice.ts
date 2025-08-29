import { createSlice } from "@reduxjs/toolkit";
import type { TaskType } from "./types";

export interface TasksSlice {
  tasks: Array<TaskType>;
}

export const initialState = {
  tasks: [],
};

const tasksSlice = createSlice({
  name: "Tasks",
  initialState,
  reducers: {},
});

export default tasksSlice.reducer;
