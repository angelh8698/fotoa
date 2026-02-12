import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { randomUUID } from "crypto";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const handle: string = body.handle ?? "unknown";
  const board = body.board ?? {};

  const exportId = randomUUID();

  if (supabaseAdmin) {
    try {
      await supabaseAdmin.from("exports").insert({
        id: exportId,
        handle,
        board,
      });
    } catch (err) {
      console.warn("Supabase persistence skipped:", err);
    }
  } else {
    console.warn("Supabase not configured — skipping persistence");
  }

  return NextResponse.json({
    id: exportId,
    downloadUrl: `#export-${exportId}`,
    message: "Export created (placeholder). In production this would return a signed URL.",
  });
}
