import { api } from "../../app/api";
import type { GetTasksResponse } from "./types";

export const tasksApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getTasks: builder.query<GetTasksResponse, void>({
      query: () => {
        return {
          url: "/tasks/list",
          method: "GET",
        };
      },
      providesTags: ["Tasks"],
    }),
    addTask: builder.mutation({
      query: (data: { title: string }) => {
        return {
          url: "/tasks/",
          method: "POST",
          body: data,
        };
      },
      invalidatesTags: ["Tasks"],
    }),
    updateTask: builder.mutation({
      query: (data: { title: string; id: number }) => {
        return {
          url: `/${data.id}`,
          method: "PATCH",
          body: data,
        };
      },
      invalidatesTags: ["Tasks"],
    }),
    updateTaskStatus: builder.mutation({
      query: (data: { completed: boolean; id: number }) => {
        return {
          url: `tasks/${data.id}/status`,
          method: "PATCH",
          body: data,
        };
      },
      invalidatesTags: ["Tasks"],
    }),
  }),
});

export const {
  useAddTaskMutation,
  useGetTasksQuery,
  useUpdateTaskMutation,
  useUpdateTaskStatusMutation,
} = tasksApi;
