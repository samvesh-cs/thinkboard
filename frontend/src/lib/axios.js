import axios from "axios";
import { showError } from "../utils/toast.jsx";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
    withCredentials: true,
});

api.interceptors.response.use(
    (response) => response,

    (error) => {
        if (error.response?.status === 429) {
            showError(
                error.response.data.message ||
                "Too many requests. Please try again later."
            );
        }

        return Promise.reject(error);
    }
);

export default api;