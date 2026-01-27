"use client";

import { useState } from "react";
import { getReferralLink } from "@/lib/utils";

interface WaitlistFormProps {
  referredBy?: string | null;
}

export default function WaitlistForm({ referredBy }: WaitlistFormProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [referralCode, setReferralCode] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || status === "loading") return;

    setStatus("loading");
    setErrorMessage(null);

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, referredBy }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setReferralCode(data.referralCode);
      setStatus("success");
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong");
      setStatus("error");
    }
  };

  const handleCopy = async () => {
    if (!referralCode) return;

    try {
      await navigator.clipboard.writeText(getReferralLink(referralCode));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers
      const textArea = document.createElement("textarea");
      textArea.value = getReferralLink(referralCode);
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (status === "success" && referralCode) {
    return (
      <div className="w-full max-w-md space-y-6">
        <div className="space-y-2">
          <p className="text-small text-gray">You&apos;re on the list.</p>
          <p className="text-small">Share your link to move up:</p>
        </div>

        <div className="flex">
          <input
            type="text"
            readOnly
            value={getReferralLink(referralCode)}
            className="flex-1 px-4 py-3 border border-black text-small bg-white focus:outline-none"
          />
          <button
            onClick={handleCopy}
            className="px-6 py-3 bg-black text-white text-small transition-opacity hover:opacity-80"
          >
            {copied ? "copied" : "copy"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md space-y-4">
      <div className="flex flex-col sm:flex-row">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          required
          disabled={status === "loading"}
          className="flex-1 px-4 py-3 border border-black text-body placeholder:text-gray transition-colors focus:outline-none focus:border-gray disabled:opacity-50"
          autoComplete="email"
        />
        <button
          type="submit"
          disabled={status === "loading" || !email}
          className="px-8 py-3 bg-black text-white text-small lowercase transition-opacity hover:opacity-80 disabled:opacity-50 sm:ml-0 mt-3 sm:mt-0"
        >
          {status === "loading" ? "..." : "join waitlist"}
        </button>
      </div>

      {status === "error" && errorMessage && (
        <p className="text-small text-gray">{errorMessage}</p>
      )}

      <p className="text-tiny text-gray">
        First 3 free. Then $2.99 per dump.
      </p>
    </form>
  );
}
