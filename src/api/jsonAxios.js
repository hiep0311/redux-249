import axios from "axios";

const baseURL = import.meta.env.VITE_API_URL;

export const jsonAxios = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});

// (Tuỳ chọn) interceptor để log lỗi / thêm auth header
jsonAxios.interceptors.response.use(
  res => res,
  err => {
    // console.error("API error", err);
    return Promise.reject(err);
  }
);
