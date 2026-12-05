
import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

import { adminApi } from "../services/adminApi";

const AdminAuthContext = createContext(null);

export function AdminAuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  // A full page refresh requires the administrator to sign in again.
  async function checkSession() {
    setAdmin(null);
    setLoading(false);
  }

  useEffect(() => {
    checkSession();
  }, []);

  async function login(email, password) {
    const result = await adminApi.login(email, password);
    setAdmin(result.admin);
    return result;
  }

  async function logout() {
    try {
      await adminApi.logout();
    } finally {
      setAdmin(null);
    }
  }

  return (
    <AdminAuthContext.Provider
      value={{ admin, loading, login, logout, checkSession }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  const context = useContext(AdminAuthContext);

  if (!context) {
    throw new Error(
      "useAdminAuth must be used inside AdminAuthProvider."
    );
  }

  return context;
}
