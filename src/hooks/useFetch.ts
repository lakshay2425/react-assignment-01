import { useState, useEffect } from "react";
import axios from "axios";
import type { ApiResponse } from "../types";

interface UseFetchResult<T> {
  data: T[];
  loading: boolean;
  error: string | null;
}

/**
 * Custom hook to fetch paginated data from the FreeAPI.
 * Implements AbortController for cleanup in useEffect.
 */
export function useFetch<T>(url: string): UseFetchResult<T> {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchData = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await axios.get<ApiResponse<T>>(url, {
          signal: controller.signal,
        });

        setData(response.data.data.data);
      } catch (err: unknown) {
        // Don't set error state if the request was intentionally aborted
        if (axios.isCancel(err)) return;
        setError(
          err instanceof Error ? err.message : "An unexpected error occurred"
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchData();

    // Cleanup — abort the request when the component unmounts or url changes
    return () => {
      controller.abort();
    };
  }, [url]);

  return { data, loading, error };
}
