import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type ColumnType = {
  id: string;
  title: string;
};

type BoardState = {
  columns: ColumnType[];
};

const initialState: BoardState = {
  columns: [
    { id: "todo", title: "To do" },
    { id: "doing", title: "In progress" },
    { id: "done", title: "Done" },
  ],
};

const columnSlice = createSlice({
  name: "board",
  initialState,
  reducers: {
    columnAdded(state, action: PayloadAction<ColumnType>) {
      state.columns.push(action.payload);
    },
    columnRenamed(state, action: PayloadAction<{ id: string; title: string }>) {
      const column = state.columns.find(
        (column) => column.id === action.payload.id,
      );

      if (column) {
        column.title = action.payload.title;
      }
    },
  },
});

export const { columnAdded, columnRenamed } = columnSlice.actions;
export default columnSlice.reducer;
