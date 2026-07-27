import axios from "axios";
import { apiURL } from "../utils/hosts";

const baseURL = apiURL;

const api = axios.create({
  baseURL: baseURL,
});

const authApi = axios.create({
  baseURL: baseURL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,

  async (error) => {
    if (error.response?.status === 401) {
      const refreshToken = localStorage.getItem("refrashToken");
      console.log(refreshToken);
      if (!refreshToken) {
        localStorage.clear();
        window.location.href = "/login";
        return Promise.reject(error);
      }

      try {
        const resposta = await authApi.post("/auth/refresh", {
          refreshToken,
        });

        const novoAccess = resposta.data;

        localStorage.setItem("token", novoAccess.token);
        localStorage.setItem("refrashToken", novoAccess.refrashToken);

        error.config.headers.Authorization = `Bearer ${novoAccess.token}`;


        return authApi(error.config);
      } catch (e:any) {

        localStorage.clear();
        window.location.href = "/login";

        return Promise.reject(e);
      }
    }

    return Promise.reject(error);
  },
);

export default api;
