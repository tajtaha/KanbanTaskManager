import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type ColumnType = {
  id: string;
  title: string;
  priority: number;
  tasksIds: number[];
};

const initialState: ColumnType[] = [
  { id: "todo", title: "To do", priority: 1, tasksIds: [1, 2, 3] },
  { id: "doing", title: "In progress", priority: 2, tasksIds: [4] },
  { id: "done", title: "Done", priority: 3, tasksIds: [5, 6, 7] },
];

const columnSlice = createSlice({
  name: "columns",
  initialState,
  reducers: {
    columnAdded(state, action: PayloadAction<ColumnType>) {
      state.push(action.payload);
    },
    columnRenamed(state, action: PayloadAction<{ id: string; title: string }>) {
      const column = state.find((column) => column.id === action.payload.id);

      if (column) {
        column.title = action.payload.title;
      }
    },
    columnDeleted(state, action: PayloadAction<string>) {
      return state.filter((column) => column.id !== action.payload);
    },
    columnTaskAdded(
      state,
      action: PayloadAction<{ columnId: string; taskId: number }>,
    ) {
      const column = state.find(
        (column) => column.id === action.payload.columnId,
      );
      if (!column) return;

      column.tasksIds.push(action.payload.taskId);
    },
  },
});

export const { columnAdded, columnRenamed, columnDeleted, columnTaskAdded } =
  columnSlice.actions;
export default columnSlice.reducer;
