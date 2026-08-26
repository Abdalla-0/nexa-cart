import { createSlice } from "@reduxjs/toolkit";

interface SettingsState {
  currencyCode: string;
}

const initialState: SettingsState = {
  currencyCode: "EGP",
};

export const settingsSlice = createSlice({
  name: "settings",
  initialState,
  reducers: {
    setCurrency: (state, action) => {
      state.currencyCode = action.payload;
    },
  },
});

export const { setCurrency } = settingsSlice.actions;
export default settingsSlice.reducer;
