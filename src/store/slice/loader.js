import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isLoading: false,
  open: false,
};

const loaderSlice = createSlice({
  name: "loader",
  initialState,
  reducers: {
    setLoader: (state, action) => {
      state.isLoading = action.payload;
      state.open = action.payload;
    },
  },
});

export const { setLoader } = loaderSlice.actions;
export default loaderSlice.reducer;
