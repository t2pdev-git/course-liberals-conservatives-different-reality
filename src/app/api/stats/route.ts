import { NextResponse } from "next/server";
import {
  EMPTY_COMMUNITY_STATS,
  sanitizeCommunityStats,
} from "@/lib/progress";
import { createSupabaseAnonClient } from "@/lib/supabase/server";

export async function GET() {
  const supabase = createSupabaseAnonClient();
  if (!supabase) {
    return NextResponse.json(
      { configured: false, stats: EMPTY_COMMUNITY_STATS },
      { headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    const { data, error } = await supabase.rpc("get_community_stats");
    if (error) {
      console.error("Failed to fetch community stats:", error.message);
      return NextResponse.json(
        { configured: true, stats: EMPTY_COMMUNITY_STATS, degraded: true },
        { headers: { "Cache-Control": "no-store" } }
      );
    }

    return NextResponse.json(
      { configured: true, stats: sanitizeCommunityStats(data) },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    console.error(
      "Unexpected error fetching community stats:",
      err instanceof Error ? err.message : String(err)
    );
    return NextResponse.json(
      { configured: true, stats: EMPTY_COMMUNITY_STATS, degraded: true },
      { headers: { "Cache-Control": "no-store" } }
    );
  }
}
