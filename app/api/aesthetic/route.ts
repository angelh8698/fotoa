import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

const AESTHETICS = [
  "Warm Film",
  "Cool Minimal",
  "Moody Cinematic",
  "Bright & Airy",
  "Vintage Analog",
  "Dark Editorial",
];

const PALETTE_SETS: string[][] = [
  ["#E8C4A0", "#D4836A", "#8B4513", "#F5E6D3", "#A0522D"],
  ["#B0C4DE", "#708090", "#2F4F4F", "#E0E8F0", "#4682B4"],
  ["#2C2C2C", "#8B6914", "#DAA520", "#1A1A2E", "#C0A060"],
  ["#FFF5E1", "#FFD1DC", "#87CEEB", "#FFFACD", "#98FB98"],
  ["#D4A574", "#8B7355", "#CD853F", "#F4E4C1", "#A0826D"],
  ["#1C1C1C", "#3D3D3D", "#808080", "#C0C0C0", "#F0F0F0"],
];

const UNSPLASH_TILES = [
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=400&fit=crop",
];

export async function POST(req: NextRequest) {
  const body = await req.json();
  const handle: string = body.handle ?? "unknown";
  const uploads: string[] = body.uploads ?? [];

  // Mock CLIP + K-Means analysis
  const idx = Math.floor(Math.random() * AESTHETICS.length);
  const aesthetic = AESTHETICS[idx];
  const palette = PALETTE_SETS[idx];
  const prompt = `A ${aesthetic.toLowerCase()} mood board inspired by @${handle}'s visual style`;

  const tiles = UNSPLASH_TILES;

  // Persist to Supabase if configured
  if (supabaseAdmin) {
    try {
      await supabaseAdmin.from("moodboards").insert({
        handle,
        palette,
        aesthetic,
        prompt,
        uploads,
        tiles,
      });
    } catch (err) {
      console.warn("Supabase persistence skipped:", err);
    }
  } else {
    console.warn("Supabase not configured — skipping persistence");
  }

  return NextResponse.json({ aesthetic, palette, prompt, tiles });
}
