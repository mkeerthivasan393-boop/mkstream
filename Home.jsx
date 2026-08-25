import React, { useEffect, useState } from "react";
import { fetchHomeSections, fetchSettings } from "../lib/api";
import PopularSlideshow from "../components/PopularSlideshow";
import ContentGrid from "../components/ContentGrid";
import BannerAd from "../components/BannerAd";
import { series as allSeries } from "../lib/mockData";

function Section({ title, items, showProgress }) {
  if (!items?.length) return null;
  return (
    <section className="mt-6">
      <div className="flex items-center gap-2 px-4 mb-3">
        <h2 className="font-display text-mk-gold text-lg tracking-wide">{title}</h2>
        <span className="flex-1 h-px bg-mk-line" />
      </div>
      <ContentGrid items={items} showProgress={showProgress} />
    </section>
  );
}

export default function Home() {
  const [data, setData] = useState(null);
  const [settings, setSettings] = useState({ donationEnabled: true });

  useEffect(() => {
    fetchHomeSections().then(setData);
    fetchSettings().then(setSettings);
  }, []);

  if (!data) return <div className="p-8 text-center text-white/40">Loading…</div>;

  const popularSource = data.continueWatching.length ? data.continueWatching.map((c) => c.series ?? c) : data.trending;

  return (
    <div className="pb-10">
      <PopularSlideshow items={popularSource.length ? popularSource : allSeries} />
      <BannerAd slot="homepage-top" />
      <Section title="Trending Content" items={data.trending} />
      <Section title="Newest Releases" items={data.newest} />
      <Section title="Continue Watching" items={data.continueWatching.map((c) => c.series ?? c)} showProgress />
      <Section title="Completed Series" items={data.completed} />
      <BannerAd slot="homepage-bottom" />
    </div>
  );
}
