import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  taskList: [],
};

export const taskSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask: (state, action) => {
      state.taskList.push(action.payload);
    },
    deleteTask: (state, action) => {
      state.taskList = state.taskList.filter(
        (task) => task.id !== action.payload,
      );
    },
    updateTask: (state, action) => {
      const { id, taskName } = action.payload;
      const task = state.taskList.find((t) => t.id === id);
      if (task) {
        task.taskName = taskName;
      }
    },
    toggleCompleted: (state, action) => {
      const task = state.taskList.find(
        (task) => task.id === action.payload
      );
      if (task) {
        task.completed = !task.completed;
      }
    },
  },
});

// Action creators are generated for each case reducer function
export const { addTask, deleteTask, updateTask, toggleCompleted } = taskSlice.actions;

export default taskSlice.reducer;
