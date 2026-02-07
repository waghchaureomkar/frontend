import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  theme: "light",
  language: "en",
  isMobile: false,
  screenWidth: 0,
  drawerOpen: false,
};

const configSlice = createSlice({
  name: "config",
  initialState,
  reducers: {
    setTheme: (state, action) => {
      state.theme = action.payload;
    },
    setLanguage: (state, action) => {
      state.language = action.payload;
    },
    setIsMobile: (state, action) => {
      state.isMobile = action.payload.isMobile;
      state.screenWidth = action.payload.screenWidth;
    },
    setDrawerOpen: (state, action) => {
      state.drawerOpen = action.payload;
    },
  },
});

export const { setTheme, setLanguage, setIsMobile, setDrawerOpen } = configSlice.actions;
export default configSlice.reducer;
