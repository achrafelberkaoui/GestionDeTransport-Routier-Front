import { configureStore } from "@reduxjs/toolkit";
import camionReducer from "../features/camions/camionSlice";

export const store = configureStore({
  reducer: {
    camions: camionReducer,
  },
});
