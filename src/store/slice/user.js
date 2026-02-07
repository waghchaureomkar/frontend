import { createSlice } from "@reduxjs/toolkit";

/**
 * User Slice
 * Manages logged in user state
 * Author: Omkar Waghchaure
 */
const initialState = {
  loggedInUser: null,
};

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setLoggedInUser: (state, action) => {
      state.loggedInUser = action.payload?.loggedInUser;
    },
    clearUser: (state) => {
      state.loggedInUser = null;
    },
  },
});

export const { setLoggedInUser, clearUser } = userSlice.actions;
export default userSlice.reducer;
