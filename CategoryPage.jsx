import React, { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { fetchByCategory } from "../lib/api";
import ContentGrid from "../components/ContentGrid";
import Pagination from "../components/Pagination";
import BannerAd from "../components/BannerAd";

const PER_PAGE = 24;

export default function CategoryPage() {
  const { category } = useParams();
  const [searchParams] = useSearchParams();
  const sub = searchParams.get("sub");
  const [page, setPage] = useState(1);
  const [result, setResult] = useState({ items: [], total: 0 });

  useEffect(() => {
    setPage(1);
  }, [category, sub]);

  useEffect(() => {
    fetchByCategory(category, sub, page, PER_PAGE).then(setResult);
  }, [category, sub, page]);

  const totalPages = Math.max(1, Math.ceil(result.total / PER_PAGE));

  return (
    <div className="pb-10">
      <BannerAd slot="category-top" />
      <ContentGrid items={result.items} />
      <Pagination page={page} totalPages={totalPages} onChange={setPage} />
      <BannerAd slot="category-bottom" />
    </div>
  );
}
