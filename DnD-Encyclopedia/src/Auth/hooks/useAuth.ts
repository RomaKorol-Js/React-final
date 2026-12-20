import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../Shared/store/store";
import {
  authStatusSelector,
  userIdSelector,
} from "../../Shared/redux/user/userAction";
import {
  clearUserData,
  setIsLoading,
  setToken,
  setUserData,
  setUserError,
} from "../../Shared/redux/user/userSlicer";
import {
  createUser,
  getUserToken,
  loginUser,
  type LoginUser,
  type CreateUser,
  logoutUser,
} from "../Api/authApi";

function getErrorMessage(err: unknown, defaultMessage: string) {
  if (axios.isAxiosError(err)) {
    const msg = err.response?.data?.message;
    if (typeof msg === "string" && msg.length > 0) return msg;
  }
  return err instanceof Error ? err.message : defaultMessage;
}

export function useAuth() {
  const dispatch = useDispatch<AppDispatch>();
  const status = useSelector((state: RootState) => authStatusSelector(state));
  const userId = useSelector((state: RootState) => userIdSelector(state));

  const fetchUserData = async () => {
    dispatch(setIsLoading(true));
    try {
      const me = await getUserToken();
      dispatch(setUserData(me));
    } catch (err) {
      if (axios.isAxiosError(err) && err.response?.status === 401) {
        dispatch(clearUserData());
      } else {
        dispatch(setUserError(getErrorMessage(err, "Fail to recreate sesion")));
      }
    }
  };

  const login = async (payload: LoginUser) => {
    dispatch(setIsLoading(true));
    dispatch(setUserError(null));
    try {
      const token = await loginUser(payload);
      dispatch(setToken(token));
      const me = await getUserToken();
      dispatch(setUserData(me));
    } catch (err) {
      dispatch(setUserError(getErrorMessage(err, "fail to log in")));
      throw err;
    }
  };

  const register = async (payload: CreateUser) => {
    dispatch(setIsLoading(true));
    dispatch(setUserError(null));
    try {
      const created = await createUser(payload);
      dispatch(setIsLoading(false));
      return created;
    } catch (err) {
      dispatch(setUserError(getErrorMessage(err, "Fail to register")));
      throw err;
    }
  };

  const logout = async () => {
    dispatch(setIsLoading(true));
    dispatch(setUserError(null));
    try {
      await logoutUser();
    } catch (err) {
      dispatch(setUserError(getErrorMessage(err, "Fail to log out")));
    } finally {
      dispatch(clearUserData());
    }
  };

  return {
    ...status,
    userId,
    login,
    register,
    logout,
    fetchUserData,
  };
}
