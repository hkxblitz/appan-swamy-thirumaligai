let sb = null;
try {
  const SUPABASE_URL = "https://YOUR_ACTUAL_ID.supabase.co";
  const SUPABASE_ANON_KEY = "YOUR_ACTUAL_ANON_KEY";
  if (!SUPABASE_URL.includes("YOUR_ACTUAL_ID") && window.supabase) {
    sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  }
} catch (e) {
  console.warn("Supabase init skipped:", e);
}
