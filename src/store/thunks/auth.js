import { createAsyncThunk } from "@reduxjs/toolkit";
import { setUser, clearUser, setLoading } from "../slices/authSlice";
import { authClient, client } from "../../utility/client";
import Cookies from "js-cookie";

export const initializeSession = createAsyncThunk(
  "auth/initializeSession",
  async (_, { dispatch }) => {
    dispatch(setLoading(true));
    try {
      const res = await authClient.get("/user/profile"); 
      dispatch(setUser(res.data.data)); 
    } catch (err) {
      console.error("Session init error:", err);
      dispatch(clearUser());
    }
  }
);


export const authLogin = createAsyncThunk(
  "auth/login",
  async (values, { dispatch, rejectWithValue }) => {
    try {
      const res = await client.post("/auth/login", values);
      const token = res.data?.accessToken;
      if (token) {
        Cookies.set("token", token);
        dispatch(initializeSession());
      }
      return res.data;
    } catch (err) {
      const message = err.response?.data?.message || "Login failed!";
      return rejectWithValue(message);
    }
  }
);

export const authRegister = createAsyncThunk(
  "auth/signup",
  async (values, { rejectWithValue }) => {
    try {
      const res = await client.post("/auth/signup", values);
      return res.data;
    } catch (err) {
      console.log(err.response.data.message)
      return rejectWithValue(err.response?.data?.message || "Signup failed!");
    }
  }
);


export const authLogout = createAsyncThunk(
  "auth/logout",
  async (_, { dispatch }) => {
    dispatch(clearUser());
  }
);
