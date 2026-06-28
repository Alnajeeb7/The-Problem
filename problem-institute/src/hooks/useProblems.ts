"use client";

import { useEffect, useState, useCallback } from "react";
import { api, Problem, PaginatedProblems } from "@/lib/api";

interface UseProblemsOptions {
  category?: string;
  priority?: string;
  page?: number;
  limit?: number;
}

export function useProblems(options: UseProblemsOptions = {}) {
  const [data, setData] = useState<PaginatedProblems | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProblems = useCallback(() => {
    setLoading(true);
    setError(null);

    const params: Record<string, string | number> = {};
    if (options.category) params.category = options.category;
    if (options.priority) params.priority = options.priority;
    if (options.page) params.page = options.page;
    if (options.limit) params.limit = options.limit;

    api
      .getProblems(params)
      .then(setData)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [options.category, options.priority, options.page, options.limit]);

  useEffect(() => {
    fetchProblems();
  }, [fetchProblems]);

  return { problems: data?.data ?? [], meta: data?.meta, loading, error, refetch: fetchProblems };
}
