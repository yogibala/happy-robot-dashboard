"use client";

import { useEffect, useState } from "react";
// Import the secure server action
import { fetchSecureMetrics } from "@/app/actions/metrics";

export default function Dashboard() {
  const [metrics, setMetrics] = useState<any>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function loadMetrics() {
      const data = await fetchSecureMetrics();
      if (data) {
        setMetrics(data);
      } else {
        setError(true);
      }
    }

    loadMetrics();
  }, []);

  if (error) return <div className="p-10 text-red-500">Failed to load dashboard data. Check backend connection.</div>;
  if (!metrics) return <div className="p-10">Loading metrics securely...</div>;

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-8">Carrier Sales Dashboard</h1>

      <div className="grid grid-cols-4 gap-6">
        <div className="border rounded-xl p-6 shadow">
          <h3 className="text-gray-500 text-sm">Total Calls</h3>
          <p className="text-2xl font-bold">{metrics.total_calls}</p>
        </div>

        <div className="border rounded-xl p-6 shadow">
          <h3 className="text-gray-500 text-sm">Deals Closed</h3>
          <p className="text-2xl font-bold">{metrics.deals_closed}</p>
        </div>

        <div className="border rounded-xl p-6 shadow">
          <h3 className="text-gray-500 text-sm">Positive Sentiment</h3>
          <p className="text-2xl font-bold">{metrics.positive_sentiment}</p>
        </div>

        <div className="border rounded-xl p-6 shadow">
          <h3 className="text-gray-500 text-sm">Average Rate</h3>
          <p className="text-2xl font-bold">${metrics.avg_rate.toFixed(2)}</p>
        </div>
      </div>
      
      <div className="mt-8 p-4 bg-green-50 text-green-700 rounded-lg text-sm">
        🛡️ Security active: API calls are proxied through the server to protect credentials.
      </div>
    </div>
  );
}