import { customAlphabet } from "nanoid";

// Generate a short, URL-safe referral code
const alphabet = "0123456789abcdefghijklmnopqrstuvwxyz";
const nanoid = customAlphabet(alphabet, 8);

export function generateReferralCode(): string {
  return nanoid();
}

// Validate email format
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Format number with commas
export function formatNumber(num: number): string {
  return num.toLocaleString("en-US");
}

// Get referral link
export function getReferralLink(code: string): string {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://fotoa.app";
  return `${baseUrl}?ref=${code}`;
}
