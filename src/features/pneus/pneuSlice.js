import { createSlice } from "@reduxjs/toolkit";

const initialState = [];

const pneuSlice = createSlice({
  name: "pneus",
  initialState,
  reducers: {
    setPneus: (state, action) => {
      return action.payload;
    },

    ajouterPneu: (state, action) => {
      state.push(action.payload);
    },
    modifierPneu: (state, action) => {
      const index = state.findIndex((pneu) => pneu._id === action.payload._id);

      if (index !== -1) {
        state[index] = action.payload;
      }
    },

    supprimerPneu: (state, action) => {
      return state.filter((pneu) => pneu._id !== action.payload);
    },
  },
});

export const{ setPneus, ajouterPneu, modifierPneu, supprimerPneu } = pneuSlice.actions;

export default pneuSlice.reducer;
