import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { search } from "../lib/api";
import ContentGrid from "../components/ContentGrid";

export default function SearchResultsPage() {
  const [searchParams] = useSearchParams();
  const q = searchParams.get("q") || "";
  const [results, setResults] = useState([]);

  useEffect(() => {
    search(q).then(setResults);
  }, [q]);

  return (
    <div className="px-0 pb-10 pt-4">
      <h1 className="px-4 mb-3 text-white/70 text-sm">
        Results for <span className="text-mk-gold font-medium">"{q}"</span>
      </h1>
      <ContentGrid items={results} />
    </div>
  );
}
