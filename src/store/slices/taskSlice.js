import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { authClient } from "../../utility/client"; 
import { showAlert } from "../../utility/toast";

export const fetchTasks = createAsyncThunk("tasks/fetchTasks", async () => {
  const res = await authClient.get("/tasks");
  return res.data.data; 
});

export const createTask = createAsyncThunk(
  "tasks/createTask",
  async (taskData, { dispatch }) => {
    const res = await authClient.post("/tasks", taskData);
    showAlert("success", "Task created successfully!");
    dispatch(fetchTasks()); 
    return res.data.data; 
  }
);


export const deleteTaskAction = createAsyncThunk(
  "tasks/deleteTask",
  async (taskId, { dispatch }) => {
    await authClient.delete(`/tasks/${taskId}`);
    showAlert("success", "Task deleted successfully!");
    dispatch(fetchTasks());
    return taskId;
  }
);


export const updateTaskStatus = createAsyncThunk(
  "tasks/updateTaskStatus",
  async ({ id, status }, { dispatch }) => {
    await authClient.put(`/tasks/${id}`, { status });
    dispatch(fetchTasks()); 
    return { id, status };
  }
);

const taskSlice = createSlice({
  name: "tasks",
  initialState: {
    tasks: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.loading = false;
        state.tasks = action.payload;
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default taskSlice.reducer;
