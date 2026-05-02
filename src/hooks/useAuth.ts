import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import type { AuthUser, RegisterPayload, LoginPayload } from "../types";

const BASE = "https://api.freeapi.app/api/v1/users";

export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Fetch current user on mount
  useEffect(() => {
    const controller = new AbortController();

    const fetchUser = async () => {
      try {
        const { data } = await axios.get(`${BASE}/current-user`, {
          signal: controller.signal,
          headers: { accept: "application/json" },
          withCredentials: true,
        });
        if (data?.data) {
          setUser(data.data);
        }
      } catch {
        // Not logged in — silently ignore
      }
    };

    fetchUser();
    return () => controller.abort();
  }, []);

  const register = useCallback(async (payload: RegisterPayload) => {
    setLoading(true);
    setError(null);
    setSuccess(null);
    try {
      await axios.post(`${BASE}/register`, payload, {
        headers: {
          accept: "application/json",
          "content-type": "application/json",
        },
      });
      setSuccess("Registration successful! You can now log in.");
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        setError(
          err.response?.data?.message ?? err.message ?? "Registration failed"
        );
      } else {
        setError("Registration failed");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  const login = useCallback(async (payload: LoginPayload) => {
    setLoading(true);
    setError(null);
    setSuccess(null);
    try {
      const { data } = await axios.post(`${BASE}/login`, payload, {
        headers: {
          accept: "application/json",
          "content-type": "application/json",
        },
        withCredentials: true,
      });
      if (data?.data?.user) {
        setUser(data.data.user);
      }
      setSuccess("Login successful!");
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        setError(err.response?.data?.message ?? err.message ?? "Login failed");
      } else {
        setError("Login failed");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  const clearMessages = useCallback(() => {
    setError(null);
    setSuccess(null);
  }, []);

  return { user, loading, error, success, register, login, clearMessages };
}
