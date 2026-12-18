import { createSlice } from "@reduxjs/toolkit";
import {
  clearUserDataAction,
  setIsLoadingAction,
  setTokenAction,
  setUserDataAction,
  setUserErrorAction,
  type UserState,
} from "./userAction";

const initialState: UserState = {
  data: null,
  token: null,
  isLoading: true,
  error: null,
};

export const userSlicer = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUserData: setUserDataAction,
    setToken: setTokenAction,
    clearUserData: clearUserDataAction,
    setIsLoading: setIsLoadingAction,
    setUserError: setUserErrorAction,
  },
});

export const {
  setUserData,
  setToken,
  clearUserData,
  setIsLoading,
  setUserError,
} = userSlicer.actions;

export default userSlicer.reducer;
