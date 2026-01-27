"use client";

import { useState, useEffect, useCallback } from "react";

interface WaitlistEntry {
  id: string;
  email: string;
  referral_code: string;
  referred_by: string | null;
  created_at: string;
  referral_count: number;
}

export default function AdminPage() {
  const [entries, setEntries] = useState<WaitlistEntry[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    try {
      const response = await fetch("/api/admin/waitlist");

      if (response.status === 401) {
        // Browser will show basic auth dialog
        setError("Authentication required");
        return;
      }

      if (!response.ok) {
        throw new Error("Failed to fetch data");
      }

      const data = await response.json();
      setEntries(data.entries || []);
      setTotal(data.total || 0);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load data");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const exportCSV = () => {
    const headers = ["Email", "Referral Code", "Referred By", "Referrals", "Signed Up"];
    const rows = entries.map((entry) => [
      entry.email,
      entry.referral_code,
      entry.referred_by || "",
      entry.referral_count.toString(),
      new Date(entry.created_at).toISOString(),
    ]);

    const csv = [headers, ...rows].map((row) => row.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `fotoa-waitlist-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray">Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray">{error}</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen p-8 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="font-serif text-headline">Waitlist</h1>
          <p className="text-small text-gray">{total} signups</p>
        </div>
        <button
          onClick={exportCSV}
          className="px-6 py-2 bg-black text-white text-small transition-opacity hover:opacity-80"
        >
          export csv
        </button>
      </div>

      <div className="border border-neutral-200">
        <table className="w-full">
          <thead className="border-b border-neutral-200">
            <tr>
              <th className="text-left p-4 text-small font-medium">Email</th>
              <th className="text-left p-4 text-small font-medium">Code</th>
              <th className="text-left p-4 text-small font-medium">Referred By</th>
              <th className="text-left p-4 text-small font-medium">Referrals</th>
              <th className="text-left p-4 text-small font-medium">Date</th>
            </tr>
          </thead>
          <tbody>
            {entries.map((entry) => (
              <tr key={entry.id} className="border-b border-neutral-100 last:border-0">
                <td className="p-4 text-small">{entry.email}</td>
                <td className="p-4 text-small text-gray font-mono">{entry.referral_code}</td>
                <td className="p-4 text-small text-gray font-mono">
                  {entry.referred_by || "—"}
                </td>
                <td className="p-4 text-small">{entry.referral_count}</td>
                <td className="p-4 text-small text-gray">
                  {new Date(entry.created_at).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {entries.length === 0 && (
          <div className="p-8 text-center">
            <p className="text-gray text-small">No signups yet</p>
          </div>
        )}
      </div>
    </main>
  );
}
