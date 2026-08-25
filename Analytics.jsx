import React, { useEffect, useState } from "react";
import { fetchAnalytics } from "../../lib/api";

// Traffic count by day/week/month/year (total users), watch-hour count, and
// ad-view count, per the spec's Analytics notes.
export default function Analytics() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetchAnalytics().then(setData);
  }, []);

  if (!data) return <p className="text-white/40">Loading…</p>;

  const traffic = data.traffic ?? { day: 0, week: 0, month: 0, year: 0 };

  return (
    <div>
      <h1 className="font-display text-mk-gold text-lg mb-4">Analytics</h1>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        <Stat label="Today" value={traffic.day} />
        <Stat label="This Week" value={traffic.week} />
        <Stat label="This Month" value={traffic.month} />
        <Stat label="This Year" value={traffic.year} />
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        <Stat label="Total Watch Hours" value={data.watchHours} big />
        <Stat label="Total Ad Views" value={data.adViews} big />
      </div>
    </div>
  );
}

function Stat({ label, value, big }) {
  return (
    <div className={`panel p-4 ${big ? "text-center" : ""}`}>
      <p className="text-xs uppercase tracking-widest text-white/40">{label}</p>
      <p className={`font-display text-mk-gold ${big ? "text-3xl mt-2" : "text-xl mt-1"}`}>
        {Number(value ?? 0).toLocaleString()}
      </p>
    </div>
  );
}
