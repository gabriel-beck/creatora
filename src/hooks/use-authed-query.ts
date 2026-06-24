"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ApiError } from "@/lib/auth";

export interface QueryResult<T> {
  data: T | null;
  error: string | null;
  loading: boolean;
  /** True when the request 404'd — e.g. a creator with no profile yet. */
  notFound: boolean;
  refetch: () => void;
}

// Runs an authenticated fetch on mount and exposes loading/data/error/notFound
// plus a stable `refetch`. Centralizes the data-loading effect (and its single
// set-state-in-effect exception) so pages don't each reimplement it.
export function useAuthedQuery<T>(fetcher: () => Promise<T>): QueryResult<T> {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  // Keep the latest fetcher without making `run` re-trigger every render.
  const fetcherRef = useRef(fetcher);
  useEffect(() => {
    fetcherRef.current = fetcher;
  });

  const run = useCallback(() => {
    setLoading(true);
    setError(null);
    fetcherRef
      .current()
      .then((d) => {
        setData(d);
        setNotFound(false);
      })
      .catch((e: unknown) => {
        if (e instanceof ApiError && e.status === 404) setNotFound(true);
        else setError(e instanceof Error ? e.message : "Failed to load");
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial data load
    run();
  }, [run]);

  return { data, error, loading, notFound, refetch: run };
}
