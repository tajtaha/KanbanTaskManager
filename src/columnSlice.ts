import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type Column = {
  id: string;
  title: string;
};

type BoardState = {
  columns: Column[];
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
    columnAdded(state, action: PayloadAction<Column>) {
      state.columns.push(action.payload);
    },
  },
});

export const { columnAdded } = columnSlice.actions;
export default columnSlice.reducer;
