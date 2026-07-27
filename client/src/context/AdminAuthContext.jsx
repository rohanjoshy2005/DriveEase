import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

import { adminLogin } from "../services/api";
import AdminAPI from "../services/adminApi";

const AdminAuthContext = createContext();

export function AdminAuthProvider({ children }) {
  const [admin, setAdmin] = useState(() => {
    const savedAdmin = localStorage.getItem("adminUser");
    return savedAdmin ? JSON.parse(savedAdmin) : null;
  });

  const [token, setToken] = useState(() => {
    return localStorage.getItem("adminToken") || null;
  });

  const [loading, setLoading] = useState(true);

  // ==========================================
  // Load Admin Profile
  // ==========================================

  useEffect(() => {
    const loadAdmin = async () => {
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const res = await AdminAPI.get("/auth/me");

        if (!res.data.user.isAdmin) {
          throw new Error("Unauthorized");
        }

        setAdmin(res.data.user);

        localStorage.setItem(
          "adminUser",
          JSON.stringify(res.data.user)
        );
      } catch (err) {
        console.error(err);

        localStorage.removeItem("adminToken");
        localStorage.removeItem("adminUser");

        setAdmin(null);
        setToken(null);
      } finally {
        setLoading(false);
      }
    };

    loadAdmin();
  }, [token]);

  // ==========================================
  // Admin Login
  // ==========================================

  const login = async (credentials) => {
    const res = await adminLogin(credentials);

    localStorage.setItem(
      "adminToken",
      res.data.token
    );

    localStorage.setItem(
      "adminUser",
      JSON.stringify(res.data.user)
    );

    setToken(res.data.token);
    setAdmin(res.data.user);

    return res.data.user;
  };

  // ==========================================
  // Admin Logout
  // ==========================================

  const logout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminUser");

    setToken(null);
    setAdmin(null);
  };

  return (
    <AdminAuthContext.Provider
      value={{
        admin,
        token,
        loading,
        login,
        logout,
        isAuthenticated: !!token,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
}

export const useAdminAuth = () =>
  useContext(AdminAuthContext);

export default AdminAuthContext;