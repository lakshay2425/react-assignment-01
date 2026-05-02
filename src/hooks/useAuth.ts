import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import api, { TOKEN_KEY } from "../api/axiosInstance";
import type { AuthUser, RegisterPayload, LoginPayload } from "../types";

interface AuthResult {
  success: boolean;
  error: string;
}

export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(false);

  // Fetch current user on mount (only if a token exists)
  useEffect(() => {
    const controller = new AbortController();
    const token = localStorage.getItem(TOKEN_KEY);

    if (!token) return;

    const fetchUser = async () => {
      try {
        const { data } = await api.get("/users/current-user", {
          signal: controller.signal,
        });
        if (data?.data) {
          setUser(data.data);
        }
      } catch {
        // Token expired or invalid — clear it
        localStorage.removeItem(TOKEN_KEY);
      }
    };

    fetchUser();
    return () => controller.abort();
  }, []);

  const register = useCallback(
    async (payload: RegisterPayload): Promise<AuthResult> => {
      setLoading(true);
      try {
        await api.post("/users/register", payload);
        return { success: true, error: "" };
      } catch (err: unknown) {
        let message = "Registration failed. Please try again.";
        if (axios.isAxiosError(err)) {
          const serverMsg = err.response?.data?.message;
          if (serverMsg) {
            message = serverMsg;
          } else if (err.response?.status === 409) {
            message = "Username or email already exists.";
          } else if (err.response?.status === 422) {
            message = "Invalid input. Please check your details.";
          } else if (err.message) {
            message = err.message;
          }
        }
        return { success: false, error: message };
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const login = useCallback(
    async (payload: LoginPayload): Promise<AuthResult> => {
      setLoading(true);
      try {
        const { data } = await api.post("/users/login", payload);

        // Store the access token from the response
        const accessToken = data?.data?.accessToken;
        if (accessToken) {
          localStorage.setItem(TOKEN_KEY, accessToken);
        }

        if (data?.data?.user) {
          setUser(data.data.user);
        }
        return { success: true, error: "" };
      } catch (err: unknown) {
        let message = "Login failed. Please try again.";
        if (axios.isAxiosError(err)) {
          const serverMsg = err.response?.data?.message;
          if (serverMsg) {
            message = serverMsg;
          } else if (err.response?.status === 401) {
            message = "Invalid username or password.";
          } else if (err.response?.status === 404) {
            message = "User not found. Please register first.";
          } else if (err.message) {
            message = err.message;
          }
        }
        return { success: false, error: message };
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return { user, loading, register, login };
}
