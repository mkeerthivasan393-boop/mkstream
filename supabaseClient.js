import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

// The app still renders with sample/mock data if these are unset,
// so the template works before Supabase is wired up.
export const supabaseReady = Boolean(url && key);

export const supabase = supabaseReady ? createClient(url, key) : null;
