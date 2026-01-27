import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase";

// Simple basic auth check
function isAuthenticated(request: NextRequest): boolean {
  const authHeader = request.headers.get("authorization");

  if (!authHeader || !authHeader.startsWith("Basic ")) {
    return false;
  }

  const base64Credentials = authHeader.split(" ")[1];
  const credentials = Buffer.from(base64Credentials, "base64").toString("utf8");
  const [username, password] = credentials.split(":");

  const expectedUsername = process.env.ADMIN_USERNAME;
  const expectedPassword = process.env.ADMIN_PASSWORD;

  return username === expectedUsername && password === expectedPassword;
}

export async function GET(request: NextRequest) {
  // Check authentication
  if (!isAuthenticated(request)) {
    return new NextResponse("Unauthorized", {
      status: 401,
      headers: {
        "WWW-Authenticate": 'Basic realm="Admin"',
      },
    });
  }

  try {
    const supabase = createServerClient();

    // Check if Supabase is configured
    if (!supabase) {
      return NextResponse.json({ error: "Database not configured", entries: [], total: 0 }, { status: 503 });
    }

    const { data, error } = await supabase
      .from("waitlist")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Admin API error:", error);
      return NextResponse.json({ error: "Failed to fetch data" }, { status: 500 });
    }

    // Get referral counts for each entry
    const entriesWithReferrals = await Promise.all(
      (data || []).map(async (entry) => {
        const { count } = await supabase
          .from("waitlist")
          .select("*", { count: "exact", head: true })
          .eq("referred_by", entry.referral_code);

        return {
          ...entry,
          referral_count: count || 0,
        };
      })
    );

    return NextResponse.json({
      entries: entriesWithReferrals,
      total: data?.length || 0,
    });
  } catch (error) {
    console.error("Admin API error:", error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}
