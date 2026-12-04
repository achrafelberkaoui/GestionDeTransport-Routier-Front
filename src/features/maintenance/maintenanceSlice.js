import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  maintenances: [],
};

const maintenanceSlice = createSlice({
  name: "maintenance",
  initialState,

  reducers: {
    setMaintenances: (state, action) => {
      state.maintenances = action.payload;
    },

    ajouterMaintenance: (state, action) => {
      state.maintenances.push(action.payload);
    },

    modifierMaintenance: (state, action) => {
      const index = state.maintenances.findIndex(
        (maintenance) => maintenance._id === action.payload._id,
      );

      if (index !== -1) {
        state.maintenances[index] = action.payload;
      }
    },

    supprimerMaintenance: (state, action) => {
      state.maintenances = state.maintenances.filter(
        (maintenance) => maintenance._id !== action.payload,
      );
    },
  },
});

export const {
  setMaintenances,
  ajouterMaintenance,
  modifierMaintenance,
  supprimerMaintenance,
} = maintenanceSlice.actions;

export default maintenanceSlice.reducer;
