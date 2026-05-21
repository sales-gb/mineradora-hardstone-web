import { NextResponse } from "next/server";
import { fetchGoldPrice } from "@/lib/api/gold-price";

export const revalidate = 900; // 15 minutes ISR

export async function GET() {
  try {
    const data = await fetchGoldPrice();
    return NextResponse.json(data, {
      headers: {
        "Cache-Control": "public, s-maxage=900, stale-while-revalidate=60",
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch gold price" },
      { status: 500 }
    );
  }
}
