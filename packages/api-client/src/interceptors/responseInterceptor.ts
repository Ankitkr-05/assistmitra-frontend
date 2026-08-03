import {
  AxiosError,
  AxiosInstance,
  AxiosResponse,
} from "axios";

export const setupResponseInterceptor = (
  apiClient: AxiosInstance,
): void => {
  apiClient.interceptors.response.use(
    (response: AxiosResponse) => {
      return response;
    },
    (error: AxiosError) => {
      return Promise.reject(error);
    },
  );
};