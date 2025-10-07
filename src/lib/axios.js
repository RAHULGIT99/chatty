import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: "https://chat-app-backend-hjbt.onrender.com/api",
  withCredentials: false,
});
