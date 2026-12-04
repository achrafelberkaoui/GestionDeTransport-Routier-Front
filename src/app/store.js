import { configureStore } from "@reduxjs/toolkit";
import camionReducer from "../features/camions/camionSlice";
import pneuReducer from "../features/pneus/pneuSlice";
import maintenanceReducer from "../features/maintenance/maintenanceSlice";

export const store = configureStore({
  reducer: {
    camions: camionReducer,
    pneus: pneuReducer,
    maintenance: maintenanceReducer,
  },
});
