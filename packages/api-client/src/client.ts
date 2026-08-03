import axios, { AxiosInstance } from "axios";

import { ApiClientConfig } from "./config/apiConfig";
import { setupRequestInterceptor } from "./interceptors/requestInterceptor";
import { setupResponseInterceptor } from "./interceptors/responseInterceptor";

export const createApiClient = (
  config: ApiClientConfig,
): AxiosInstance => {
  const apiClient = axios.create({
    baseURL: config.baseURL,
    timeout: config.timeout ?? 30000,
    withCredentials:
      config.withCredentials ?? true,
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
  });

  setupRequestInterceptor(apiClient);
  setupResponseInterceptor(apiClient);

  return apiClient;
};