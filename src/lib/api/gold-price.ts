import type { GoldPrice } from "@/types";

const CACHE_KEY = "gold_price_cache";
const REVALIDATE_SECONDS = 900; // 15 minutes

export async function fetchGoldPrice(): Promise<GoldPrice> {
  const apiKey = process.env.GOLD_API_KEY;

  if (!apiKey) {
    return getMockGoldPrice();
  }

  try {
    const response = await fetch("https://www.goldapi.io/api/XAU/USD", {
      headers: {
        "x-access-token": apiKey,
        "Content-Type": "application/json",
      },
      next: { revalidate: REVALIDATE_SECONDS },
    });

    if (!response.ok) {
      throw new Error(`Gold API error: ${response.status}`);
    }

    const data = await response.json();

    return {
      price: data.price,
      currency: "USD",
      change: data.ch ?? 0,
      changePercent: data.chp ?? 0,
      open: data.open_price ?? data.price,
      high52w: data["52week_high"] ?? data.price,
      low52w: data["52week_low"] ?? data.price,
      change12m: data.chp ?? 0,
      timestamp: new Date().toISOString(),
    };
  } catch {
    return getMockGoldPrice();
  }
}

function getMockGoldPrice(): GoldPrice {
  return {
    price: 3018.4,
    currency: "USD",
    change: 54.7,
    changePercent: 1.84,
    open: 2842.1,
    high52w: 3018.4,
    low52w: 2214.6,
    change12m: 31.7,
    timestamp: new Date().toISOString(),
  };
}
