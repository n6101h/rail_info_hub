// Supabase接続情報
const SUPABASE_URL = "https://sylwrdkzjqtqmpdomufe.supabase.co";
const SUPABASE_KEY = "sb_publishable_kDTjNnfr2pKO6x79FICR1w_4FYAzBhC";

// Supabaseクライアント
const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);
