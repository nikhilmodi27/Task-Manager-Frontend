import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface Task {
  _id: string;
  title: string;
  description: string;
  status: string;
}

const taskSlice = createSlice({
  name: "tasks",
  initialState: [] as Task[],
  reducers: {
    setTasks: (_state, action: PayloadAction<Task[]>) => {
      return action.payload;
    },
    addTask: (state, action: PayloadAction<Task[]>) => {
      state.push(...action.payload);
    },
    removeTask: (state, action: PayloadAction<string>) => {
      return state.filter((task) => task._id !== action.payload);
    },
    toggleTaskCompletion: (state, action: PayloadAction<string>) => {
      const task = state.find((task) => task._id === action.payload);
      if (task) {
        task.status = task.status === "completed" ? "pending" : "completed";
      }
    },
  },
});

export const { setTasks, addTask, removeTask, toggleTaskCompletion } =
  taskSlice.actions;

export default taskSlice.reducer;
