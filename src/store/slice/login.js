import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
  token: null,
  isAuthenticated: false,
  userDetails: {},
  renderCount: 0,
};

const loginSlice = createSlice({
  name: "login",
  initialState,
  reducers: {
    setLogin: (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;
    },
    setLogout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.userDetails = {};
    },
    setUserDetails: (state, action) => {
      state.userDetails = action.payload.userDetails;
      state.token = action.payload.userDetails?.token;
      state.isAuthenticated = true;
    },
    setRenderCount: (state, action) => {
      state.renderCount = action.payload.renderCount;
    },
  },
});

export const { setLogin, setLogout, setUserDetails, setRenderCount } =
  loginSlice.actions;
export default loginSlice.reducer;
