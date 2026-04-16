// const BASE_URL = import.meta.env.VITE_API_BASE_URL as string;

const BASE_URL = "http://localhost:8000/api";

export const getBaseUrl = (): string => BASE_URL;

export const getAuthToken = (): string | null => {
  return localStorage.getItem("token");
};
