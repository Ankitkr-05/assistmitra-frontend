import {
  AxiosInstance,
  InternalAxiosRequestConfig,
} from "axios";

export const setupRequestInterceptor = (
  apiClient: AxiosInstance,
): void => {
  apiClient.interceptors.request.use(
    (
      config: InternalAxiosRequestConfig,
    ) => {
      return config;
    },
    (error) => {
      return Promise.reject(error);
    },
  );
};