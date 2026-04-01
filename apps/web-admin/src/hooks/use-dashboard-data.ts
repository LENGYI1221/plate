import { useEffect, useState } from "react";

import { fetchDashboardData } from "../api";
import type { DashboardData } from "../types";

interface DashboardState {
  readonly status: "idle" | "loading" | "ready" | "error";
  readonly data: DashboardData | null;
  readonly errorMessage: string | null;
}

const INITIAL_STATE: DashboardState = {
  status: "idle",
  data: null,
  errorMessage: null
};

export function useDashboardData() {
  const [state, setState] = useState<DashboardState>(INITIAL_STATE);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setState({
        status: "loading",
        data: null,
        errorMessage: null
      });

      try {
        const data = await fetchDashboardData();
        if (cancelled) {
          return;
        }

        setState({
          status: "ready",
          data,
          errorMessage: null
        });
      } catch (error) {
        if (cancelled) {
          return;
        }

        setState({
          status: "error",
          data: null,
          errorMessage: error instanceof Error ? error.message : "Unknown dashboard error"
        });
      }
    }

    void load();
    const intervalId = window.setInterval(() => {
      void load();
    }, 10000);

    return () => {
      cancelled = true;
      window.clearInterval(intervalId);
    };
  }, []);

  return state;
}
