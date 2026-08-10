import axios from "axios";

const api = axios.create({
  baseURL: `${import.meta.env.VITE_API_BACKEND_URL}`,
  withCredentials: true,
});

api.interceptors.response.use(
  function (response) {
    return response;
  },
  async function (error) {
    const originalRequest = error.config;

    if (
      error.response.status === 401 &&
      !originalRequest.retry &&
      !originalRequest.url?.includes("login") &&
      !originalRequest.url.includes("refresh")
    ) {
      originalRequest.retry = true;

      try {
        await api.post("api/user/refresh/");
        return api(originalRequest);
      } catch (refreshError) {
        return Promise.reject(refreshError);
      }
    }
    return Promise.reject(error);
  },
);

export default api;
