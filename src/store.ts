import { configureStore } from "@reduxjs/toolkit";
import columnReducer from "./columnSlice";

export const store = configureStore({
  reducer: {
    board: columnReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
