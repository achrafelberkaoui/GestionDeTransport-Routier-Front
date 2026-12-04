import { createSlice } from "@reduxjs/toolkit";

const initialState = [];

const camionSlice = createSlice({
  name: "camions",
  initialState,
  reducers: {
    setCamions: (state, action) => {
      return action.payload;
    },
    ajouterCamion: (state, action) => {
      state.push(action.payload);
    },
    supprimerCamion: (state, action) => {
      return state.filter((camion) => camion._id !== action.payload);
    },
  },
});

export const { setCamions, ajouterCamion, supprimerCamion } = camionSlice.actions;

export default camionSlice.reducer;
