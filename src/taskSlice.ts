import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type TaskType = {
  id: number;
  title: string;
  description: string;
  color: string;
};

const initialState: TaskType[] = [
  {
    id: 1,
    title: "Learn React",
    description: "Learn React basics",
    color: "red",
  },
  {
    id: 2,
    title: "Learn Redux",
    description: "Understand Redux Toolkit",
    color: "blue",
  },
  {
    id: 3,
    title: "Build a Kanban",
    description: "Create a board",
    color: "yello",
  },
  {
    id: 4,
    title: "Create components",
    description: "Build reusable components",
    color: "green",
  },
  {
    id: 5,
    title: "Finish project",
    description: "Complete the project",
    color: "pink",
  },
  {
    id: 6,
    title: "Test application",
    description: "Test functionality",
    color: "purple",
  },
  {
    id: 7,
    title: "Deploy application",
    description: "Deploy the project",
    color: "orange",
  },
];

const taskSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    taskAdded(state, action: PayloadAction<TaskType>) {
      state.push(action.payload);
    },
    tasksDeleted(state, action: PayloadAction<number[]>) {
      const ids = new Set(action.payload);
      return state.filter((task) => !ids.has(task.id));
    },
  },
});

export const { taskAdded, tasksDeleted } = taskSlice.actions;
export default taskSlice.reducer;
