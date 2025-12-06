import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  token: sessionStorage.getItem("token") || null,
  isLoggedIn: JSON.parse(sessionStorage.getItem("isLoggedIn") || "false"),
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action) => {
      state.token = action.payload;
      state.isLoggedIn = true;
      sessionStorage.setItem("token", action.payload);
      sessionStorage.setItem("isLoggedIn", "true");
    },
    logout: (state) => {
      state.token = null;
      state.isLoggedIn = false;
      sessionStorage.removeItem("token");
      sessionStorage.removeItem("isLoggedIn");
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;
