import React from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { categories, subcategories, languageFilters } from "../lib/mockData";

// Row 1: main categories (All / Anime / Donghua / Cartoon / Series / Serial).
// Row 2: that category's subcategories if it has any — otherwise the row is
// reused for the language filter (Sub / Dub / Eng), per the notes:
// "if the category not have the subcategory, fill that [space] with the
// language category."
export default function CategoryTabs() {
  const navigate = useNavigate();
  const params = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = params.category || "all";
  const activeSub = searchParams.get("sub");
  const activeLang = searchParams.get("lang");

  const subs = subcategories[activeCategory];

  return (
    <div className="w-full">
      <div className="flex gap-2 overflow-x-auto px-4 py-3 no-scrollbar">
        {categories.map((c) => (
          <button
            key={c.slug}
            onClick={() => navigate(c.slug === "all" ? "/" : `/browse/${c.slug}`)}
            className={`pill ${activeCategory === c.slug ? "pill-active" : ""}`}
          >
            {c.label}
            {c.slug === activeCategory && c.slug !== "all" ? " ★" : ""}
          </button>
        ))}
      </div>

      {subs ? (
        <div className="flex gap-2 overflow-x-auto px-4 pb-3 no-scrollbar">
          {subs.map((s) => (
            <button
              key={s.slug}
              onClick={() => setSearchParams({ sub: s.slug })}
              className={`pill text-xs ${activeSub === s.slug || (!activeSub && s.slug.startsWith("all")) ? "pill-active" : ""}`}
            >
              {s.label}
            </button>
          ))}
        </div>
      ) : (
        <div className="flex gap-2 overflow-x-auto px-4 pb-3 no-scrollbar">
          {languageFilters.map((l) => (
            <button
              key={l.slug}
              onClick={() => setSearchParams({ lang: l.slug })}
              className={`pill text-xs ${activeLang === l.slug ? "pill-active" : ""}`}
            >
              {l.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
