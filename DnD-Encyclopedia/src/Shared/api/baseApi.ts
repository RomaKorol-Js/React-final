import axios from "axios";

export const publicAxios = axios.create({
  baseURL: "https://dnd-encyclopedia-backend.onrender.com",
  withCredentials: true,
});

export const privateAxios = axios.create({
  baseURL: "https://dnd-encyclopedia-backend.onrender.com",
  withCredentials: true,
});

export const externalAxios = axios.create({
  baseURL: "https://www.dnd5eapi.co",
  withCredentials: false,
});
