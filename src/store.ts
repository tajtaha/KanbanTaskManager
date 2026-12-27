import { configureStore } from "@reduxjs/toolkit";
import columnsReducer from "./columnSlice";
import tasksReducer from "./taskSlice";

export const store = configureStore({
  reducer: {
    columns: columnsReducer,
    tasks: tasksReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
