import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export const revalidate = 30; // Revalidate every 30 seconds

export async function GET() {
  try {
    // Check if Supabase is configured
    if (!supabase) {
      return NextResponse.json({ count: 0 });
    }

    const { count, error } = await supabase
      .from("waitlist")
      .select("*", { count: "exact", head: true });

    if (error) {
      console.error("Supabase count error:", error);
      return NextResponse.json({ count: 0 });
    }

    return NextResponse.json({ count: count || 0 });
  } catch (error) {
    console.error("Count API error:", error);
    return NextResponse.json({ count: 0 });
  }
}
