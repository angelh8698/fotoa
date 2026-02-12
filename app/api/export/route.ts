import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin, isSupabaseAdminConfigured } from "@/lib/supabaseAdmin";
import { v4 as uuidv4 } from "uuid";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { handle, board } = body;

    if (!handle || !board) {
      return NextResponse.json(
        { error: "Handle and board data are required" },
        { status: 400 }
      );
    }

    const exportId = uuidv4();

    // Persist to Supabase if configured
    if (isSupabaseAdminConfigured() && supabaseAdmin) {
      const { error } = await supabaseAdmin.from("exports").insert({
        id: exportId,
        handle,
        board,
      });

      if (error) {
        console.warn("Failed to persist export to Supabase:", error.message);
      }
    } else {
      console.warn(
        "Supabase not configured - skipping persistence. Set SUPABASE_SERVICE_ROLE_KEY to enable."
      );
    }

    // In production, this would generate and store the actual image
    // For now, return a placeholder download link
    const result = {
      id: exportId,
      downloadUrl: `https://placeholder.pics/svg/1200x800/DEDEDE/555555/Mood%20Board%20Export`,
      message: "Export created successfully",
    };

    return NextResponse.json(result);
  } catch (error) {
    console.error("Export error:", error);
    return NextResponse.json(
      { error: "Failed to create export" },
      { status: 500 }
    );
  }
}
