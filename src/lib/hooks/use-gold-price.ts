"use client";

import useSWR from "swr";
import type { GoldPrice } from "@/types";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

const REFRESH_INTERVAL = 15 * 60 * 1000; // 15 minutes

export function useGoldPrice(initialData?: GoldPrice) {
  const { data, error, isLoading } = useSWR<GoldPrice>(
    "/api/gold-price",
    fetcher,
    {
      fallbackData: initialData,
      refreshInterval: REFRESH_INTERVAL,
      revalidateOnFocus: false,
      dedupingInterval: REFRESH_INTERVAL,
    }
  );

  return {
    data,
    error,
    isLoading,
  };
}
