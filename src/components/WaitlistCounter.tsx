"use client";

import { useEffect, useState } from "react";
import { formatNumber } from "@/lib/utils";

export default function WaitlistCounter() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    const fetchCount = async () => {
      try {
        const response = await fetch("/api/waitlist/count");
        const data = await response.json();
        if (data.count !== undefined) {
          setCount(data.count);
        }
      } catch {
        // Silently fail - counter is non-essential
      }
    };

    fetchCount();

    // Refresh every 30 seconds
    const interval = setInterval(fetchCount, 30000);
    return () => clearInterval(interval);
  }, []);

  if (count === null) {
    return null;
  }

  return (
    <p className="text-small text-gray">
      {formatNumber(count)} {count === 1 ? "person" : "people"} waiting
    </p>
  );
}
