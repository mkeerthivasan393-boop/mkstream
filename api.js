// Central data-access layer. Every function tries Supabase first and falls
// back to the bundled mock data, so the same UI code works with an empty
// database, the demo dataset, or your real content.
import { supabase, supabaseReady } from "./supabaseClient";
import * as mock from "./mockData";

export async function fetchHomeSections() {
  if (!supabaseReady) {
    return {
      trending: mock.getTrending(),
      newest: mock.getNewest(),
      continueWatching: mock.getContinueWatching(),
      completed: mock.getCompleted()
    };
  }
  const [trending, newest, continuing, completed] = await Promise.all([
    supabase.from("series").select("*").eq("trending", true).limit(20),
    supabase.from("series").select("*").order("created_at", { ascending: false }).limit(20),
    supabase.from("watch_progress").select("*, series(*)").limit(20),
    supabase.from("series").select("*").eq("status", "Finished").limit(20)
  ]);
  return {
    trending: trending.data ?? [],
    newest: newest.data ?? [],
    continueWatching: continuing.data ?? [],
    completed: completed.data ?? []
  };
}

export async function fetchByCategory(categorySlug, subcategorySlug, page = 1, perPage = 24) {
  if (!supabaseReady) {
    let items = mock.series;
    if (categorySlug && categorySlug !== "all") {
      items = items.filter((s) => s.category === categorySlug);
    }
    if (subcategorySlug && subcategorySlug !== "all-donghua" && subcategorySlug !== "all-anime") {
      items = items.filter((s) => s.subcategory === subcategorySlug);
    }
    const start = (page - 1) * perPage;
    return { items: items.slice(start, start + perPage), total: items.length };
  }
  let query = supabase.from("series").select("*", { count: "exact" });
  if (categorySlug && categorySlug !== "all") query = query.eq("category", categorySlug);
  if (subcategorySlug) query = query.eq("subcategory", subcategorySlug);
  const start = (page - 1) * perPage;
  const { data, count } = await query.range(start, start + perPage - 1);
  return { items: data ?? [], total: count ?? 0 };
}

export async function fetchSeries(id) {
  if (!supabaseReady) return mock.getSeriesById(id);
  const { data } = await supabase
    .from("series")
    .select("*, episodes(*)")
    .eq("id", id)
    .single();
  return data;
}

export async function fetchRecommendations(id) {
  if (!supabaseReady) return mock.getRecommendations(id);
  const { data } = await supabase.from("series").select("*").neq("id", id).limit(3);
  return data ?? [];
}

export async function search(query) {
  if (!supabaseReady) return mock.searchSeries(query);
  const { data } = await supabase
    .from("series")
    .select("*")
    .ilike("title", `%${query}%`)
    .limit(6);
  return data ?? [];
}

export async function recordWatchProgress(userId, seriesId, epNo, progressPct) {
  if (!supabaseReady) return; // no-op in demo mode
  await supabase.from("watch_progress").upsert({
    user_id: userId,
    series_id: seriesId,
    ep_no: epNo,
    progress_pct: progressPct,
    updated_at: new Date().toISOString()
  });
}

// ---- Admin content management ----
export async function upsertSeries(payload) {
  if (!supabaseReady) {
    console.warn("Supabase not configured — connect it to persist admin uploads.");
    return { id: payload.id ?? `demo-${Date.now()}` };
  }
  const { data, error } = await supabase.from("series").upsert(payload).select().single();
  if (error) throw error;
  return data;
}

export async function deleteSeries(id) {
  if (!supabaseReady) return;
  const { error } = await supabase.from("series").delete().eq("id", id);
  if (error) throw error;
}

export async function fetchAnalytics() {
  if (!supabaseReady) {
    return {
      traffic: { day: 1240, week: 8460, month: 32100, year: 301500 },
      watchHours: 18230,
      adViews: 9042
    };
  }
  const { data } = await supabase.from("analytics_daily").select("*").order("date", { ascending: false }).limit(365);
  return data ?? [];
}

export async function fetchSettings() {
  if (!supabaseReady) {
    return { donationEnabled: true, telegramBotLink: import.meta.env.VITE_TELEGRAM_BOT_LINK || "" };
  }
  const { data } = await supabase.from("site_settings").select("*").single();
  return data ?? {};
}

export async function updateSettings(patch) {
  if (!supabaseReady) return patch;
  const { data, error } = await supabase.from("site_settings").update(patch).eq("id", 1).select().single();
  if (error) throw error;
  return data;
}
