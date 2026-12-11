import { NextResponse } from "next/server";
import { getGoldSnapshot } from "@/lib/gold-api";
import { getRefreshMs } from "@/lib/cache";

export const dynamic = "force-dynamic";

export async function GET() {
  const snapshot = await getGoldSnapshot();
  return NextResponse.json(snapshot, {
    headers: {
      "Cache-Control": `public, s-maxage=${Math.floor(getRefreshMs() / 1000)}, stale-while-revalidate=60`,
    },
  });
}
