import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin, isSupabaseAdminConfigured } from "@/lib/supabaseAdmin";
import { v4 as uuidv4 } from "uuid";

// Mock aesthetic labels
const AESTHETICS = [
  "Minimalist Modern",
  "Warm Bohemian",
  "Dark Academia",
  "Coastal Calm",
  "Urban Industrial",
  "Soft Feminine",
  "Nature Organic",
  "Retro Vintage",
  "Moody Cinematic",
  "Clean Scandinavian",
];

// Mock color palettes
const PALETTES: Record<string, string[]> = {
  "Minimalist Modern": ["#FFFFFF", "#F5F5F5", "#E0E0E0", "#212121", "#757575"],
  "Warm Bohemian": ["#D4A574", "#C4956A", "#8B6914", "#F5E6D3", "#2C1810"],
  "Dark Academia": ["#3D2B1F", "#5C4033", "#8B7355", "#D4C4B0", "#1A1A2E"],
  "Coastal Calm": ["#87CEEB", "#E0F4FF", "#F5F5DC", "#2F4F4F", "#FFFFFF"],
  "Urban Industrial": ["#2C2C2C", "#5A5A5A", "#8B8B8B", "#D4D4D4", "#FF6B35"],
  "Soft Feminine": ["#FFB6C1", "#FFC0CB", "#FFE4E1", "#FFFFFF", "#DDA0DD"],
  "Nature Organic": ["#228B22", "#90EE90", "#F0FFF0", "#8B4513", "#D2B48C"],
  "Retro Vintage": ["#FF6F61", "#FFD700", "#40E0D0", "#FF69B4", "#FFFACD"],
  "Moody Cinematic": ["#1A1A2E", "#16213E", "#0F3460", "#E94560", "#533483"],
  "Clean Scandinavian": ["#FFFFFF", "#F8F8F8", "#E8E8E8", "#2C3E50", "#BDC3C7"],
};

// Mock Unsplash tile URLs
function getMockTiles(aesthetic: string): string[] {
  const queries: Record<string, string> = {
    "Minimalist Modern": "minimal+interior",
    "Warm Bohemian": "bohemian+decor",
    "Dark Academia": "library+vintage",
    "Coastal Calm": "beach+ocean",
    "Urban Industrial": "industrial+loft",
    "Soft Feminine": "pink+aesthetic",
    "Nature Organic": "forest+plants",
    "Retro Vintage": "retro+vintage",
    "Moody Cinematic": "cinematic+dark",
    "Clean Scandinavian": "scandinavian+interior",
  };

  const query = queries[aesthetic] || "aesthetic";
  return Array.from({ length: 6 }, (_, i) =>
    `https://source.unsplash.com/400x400/?${query}&sig=${Date.now() + i}`
  );
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { handle, uploads } = body;

    if (!handle) {
      return NextResponse.json(
        { error: "Handle is required" },
        { status: 400 }
      );
    }

    // Mock CLIP + color clustering analysis
    // In production, this would analyze the uploaded images
    const aesthetic = AESTHETICS[Math.floor(Math.random() * AESTHETICS.length)];
    const palette = PALETTES[aesthetic];
    const tiles = getMockTiles(aesthetic);

    // Generate a mock prompt based on aesthetic
    const prompt = `Create a mood board in the style of ${aesthetic.toLowerCase()}, featuring ${palette
      .slice(0, 3)
      .join(", ")} as primary colors. The aesthetic should feel cohesive and intentional.`;

    const result = {
      id: uuidv4(),
      handle,
      aesthetic,
      palette,
      tiles,
      prompt,
      uploads: uploads || [],
    };

    // Persist to Supabase if configured
    if (isSupabaseAdminConfigured() && supabaseAdmin) {
      const { error } = await supabaseAdmin.from("moodboards").insert({
        id: result.id,
        handle: result.handle,
        palette: result.palette,
        aesthetic: result.aesthetic,
        prompt: result.prompt,
        uploads: result.uploads,
        tiles: result.tiles,
      });

      if (error) {
        console.warn("Failed to persist to Supabase:", error.message);
      }
    } else {
      console.warn(
        "Supabase not configured - skipping persistence. Set SUPABASE_SERVICE_ROLE_KEY to enable."
      );
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error("Aesthetic analysis error:", error);
    return NextResponse.json(
      { error: "Failed to analyze aesthetic" },
      { status: 500 }
    );
  }
}
