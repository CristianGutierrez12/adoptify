import axios from "axios";

const api = axios.create({ baseURL: "/api" });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("access");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (r) => r,
  async (error) => {
    if (error.response?.status === 401 && localStorage.getItem("refresh")) {
      try {
        const { data } = await axios.post("/api/auth/refresh/", { refresh: localStorage.getItem("refresh") });
        localStorage.setItem("access", data.access);
        error.config.headers.Authorization = `Bearer ${data.access}`;
        return axios.request(error.config);
      } catch (e) {
        localStorage.clear();
      }
    }
    return Promise.reject(error);
  }
);

export default api;
