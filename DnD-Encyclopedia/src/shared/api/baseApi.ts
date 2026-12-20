import axios from "axios";

export const publicAxios = axios.create({
  baseURL: "http://localhost:3030",
  withCredentials: true,
});

export const privateAxios = axios.create({
  baseURL: "http://localhost:3030",
  withCredentials: true,
});

export const externalAxios = axios.create({
  baseURL: "https://www.dnd5eapi.co",
  withCredentials: false,
});
