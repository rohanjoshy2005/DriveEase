import axios from "axios";

const AdminAPI = axios.create({
  baseURL: "http://10.168.140.63:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// =========================================
// Attach Admin JWT Automatically
// =========================================

AdminAPI.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("adminToken");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default AdminAPI;