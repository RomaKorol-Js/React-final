import { privateAxios, publicAxios } from "../../Shared/api/baseApi";

export interface AuthUser {
  id?: string;
  userId?: string;
  name: string;
  email?: string;
  userEmail?: string;
  role: string;
  created_at?: string;
}

export interface CreateUser {
  name: string;
  email: string;
  password: string;
}

export interface LoginUser {
  email: string;
  password: string;
}

export const createUser = async (payload: CreateUser) => {
  const { data } = await publicAxios.post<AuthUser>(
    "/api/user/register",
    payload,
  );
  return data;
};

export const loginUser = async (payload: LoginUser) => {
  const { data } = await publicAxios.post<string>("/api/user/login", payload);
  return data;
};

export const logoutUser = async () => {
  const { data } = await privateAxios.post<string>("/api/user/logout");
  return data;
};

export const getUserToken = async () => {
  const { data } = await privateAxios.get<AuthUser>("/api/user/me");
  return data;
};
