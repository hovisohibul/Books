import axios from "axios";
import { config } from "..";
import { getSession } from "next-auth/react";

export const BaseUrl = axios.create({
  baseURL: config.BASE_URL,
  headers: {
    "x-rapidapi-key": config.API_KEY,
    "Content-Type": "application/json",
  },
});

BaseUrl.interceptors.request.use(
  async (config) => {
    const sessionClient: any = (await getSession()) as any;

    const token = sessionClient?.token;

    if (token) {
      config.headers.Authorization = `${token}`;
    }

    return config;
  },

  (error) => {
    return Promise.reject(error);
  },
);

BaseUrl.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => Promise.reject(error),
);
