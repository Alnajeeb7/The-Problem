"use client";

import { useEffect, useState } from "react";
import { api, Stat } from "@/lib/api";
import { STATS } from "@/lib/data";

export function useStats() {
  const [stats, setStats] = useState(STATS); // static data renders immediately

  useEffect(() => {
    api
      .getStats()
      .then((data: Stat[]) => {
        if (data?.length) {
          setStats(data.map((s) => ({ num: s.value, label: s.label })));
        }
      })
      .catch(() => {
        // Backend offline — static fallback already in place, do nothing
      });
  }, []);

  return { stats };
}