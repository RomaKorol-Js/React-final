import type { PayloadAction } from "@reduxjs/toolkit";
import type { AuthUser } from "../../../Auth/Api/authApi";
import { createSelector } from "@reduxjs/toolkit";

const selectUserState = (state: { user: UserState }) => state.user;
export interface UserState {
  data: AuthUser | null;
  isLoading: boolean;
  error: string | null;
  token: string | null;
}

export const setUserDataAction = (
  state: UserState,
  action: PayloadAction<AuthUser | null>,
) => {
  state.data = action.payload;
  state.isLoading = false;
  state.error = null;
};

export const setTokenAction = (
  state: UserState,
  action: PayloadAction<string | null>,
) => {
  state.token = action.payload;
};

export const clearUserDataAction = (state: UserState) => {
  state.data = null;
  state.token = null;
  state.error = null;
  state.isLoading = false;
};

export const setIsLoadingAction = (
  state: UserState,
  action: PayloadAction<boolean>,
) => {
  state.isLoading = action.payload;
};

export const setUserErrorAction = (
  state: UserState,
  action: PayloadAction<string | null>,
) => {
  state.error = action.payload;
  state.isLoading = false;
};

export const userIdSelector = (state: { user: UserState }) =>
  state.user.data?.userId ?? state.user.data?.id ?? null;

export const currentUserSelector = (state: { user: UserState }) =>
  state.user.data;

export const authStatusSelector = createSelector(
  [selectUserState],
  (userState) => ({
    user: userState.data,
    isAuthenticated: Boolean(userState.data),
    isLoading: userState.isLoading,
    error: userState.error,
  }),
);
