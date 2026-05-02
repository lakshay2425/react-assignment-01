import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import type { AuthUser, RegisterPayload, LoginPayload } from "../types";

const BASE = "https://api.freeapi.app/api/v1/users";
const TOKEN_KEY = "freeapi_access_token";

interface AuthResult {
  success: boolean;
  error: string;
}

/**
 * Retrieves the stored access token from localStorage.
 */
function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(false);

  // Fetch current user on mount (only if a token exists)
  useEffect(() => {
    const controller = new AbortController();
    const token = getToken();

    if (!token) return;

    const fetchUser = async () => {
      try {
        const { data } = await axios.get(`${BASE}/current-user`, {
          signal: controller.signal,
          headers: {
            accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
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
        await axios.post(`${BASE}/register`, payload, {
          headers: {
            accept: "application/json",
            "content-type": "application/json",
          },
        });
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
        const { data } = await axios.post(`${BASE}/login`, payload, {
          headers: {
            accept: "application/json",
            "content-type": "application/json",
          },
        });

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
