import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { generateReferralCode, isValidEmail } from "@/lib/utils";

export async function POST(request: NextRequest) {
  try {
    // Check if Supabase is configured
    if (!supabase) {
      return NextResponse.json(
        { error: "Database not configured" },
        { status: 503 }
      );
    }

    const body = await request.json();
    const { email, referredBy } = body;

    // Validate email
    if (!email || !isValidEmail(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address" },
        { status: 400 }
      );
    }

    // Normalize email
    const normalizedEmail = email.toLowerCase().trim();

    // Check if email already exists
    const { data: existing } = await supabase
      .from("waitlist")
      .select("referral_code")
      .eq("email", normalizedEmail)
      .single();

    if (existing) {
      return NextResponse.json(
        { error: "This email is already on the waitlist", referralCode: existing.referral_code },
        { status: 409 }
      );
    }

    // Generate unique referral code
    let referralCode = generateReferralCode();
    let attempts = 0;
    const maxAttempts = 5;

    // Ensure referral code is unique
    while (attempts < maxAttempts) {
      const { data: codeExists } = await supabase
        .from("waitlist")
        .select("id")
        .eq("referral_code", referralCode)
        .single();

      if (!codeExists) break;
      referralCode = generateReferralCode();
      attempts++;
    }

    // Validate referral code if provided
    let validReferredBy: string | null = null;
    if (referredBy) {
      const { data: referrer } = await supabase
        .from("waitlist")
        .select("referral_code")
        .eq("referral_code", referredBy)
        .single();

      if (referrer) {
        validReferredBy = referredBy;
      }
    }

    // Insert new waitlist entry
    const { error: insertError } = await supabase.from("waitlist").insert({
      email: normalizedEmail,
      referral_code: referralCode,
      referred_by: validReferredBy,
    });

    if (insertError) {
      console.error("Supabase insert error:", insertError);

      // Handle unique constraint violation
      if (insertError.code === "23505") {
        return NextResponse.json(
          { error: "This email is already on the waitlist" },
          { status: 409 }
        );
      }

      return NextResponse.json(
        { error: "Something went wrong. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      referralCode,
      message: "You're on the list",
    });
  } catch (error) {
    console.error("Waitlist API error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
