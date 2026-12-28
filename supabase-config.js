// NutriCare browser configuration. Publishable key is intended for client-side use.
window.NUTRICARE_SUPABASE_URL = "https://uhtvxnvdikesfdcsufsz.supabase.co";
window.NUTRICARE_SUPABASE_PUBLISHABLE_KEY = "sb_publishable_4Jk7LUjWvgLxJtmKOQjqZg_0K9HYRqU";
window.nutriSupabase = window.supabase.createClient(
  window.NUTRICARE_SUPABASE_URL,
  window.NUTRICARE_SUPABASE_PUBLISHABLE_KEY
);
