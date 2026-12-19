// ============================================
// SUPABASE CONFIGURATION
// ============================================
// 1. Create a free project at https://supabase.com
// 2. Go to Project Settings → API
// 3. Copy your Project URL and anon/public key
// 4. Paste them below
// 5. NEVER put the service_role key here (it is secret)

const SUPABASE_URL = 'https://ogantcgwbruibblzlkbn.supabase.co';          // e.g. https://xxxxx.supabase.co
const SUPABASE_ANON_KEY = 'sb_publishable_dk-4VsfEZPS-4cEKQ6DU9w_FmXcnzle';       // public anon key only

// Initialize Supabase client (only if configured)
let supabase = null;

if (SUPABASE_URL !== 'https://ogantcgwbruibblzlkbn.supabase.co' && sb_publishable_dk-4VsfEZPS-4cEKQ6DU9w_FmXcnzle !== 'YOUR_SUPABASE_ANON_KEY') {
  supabase = window.supabase.createClient(https://ogantcgwbruibblzlkbn.supabase.co, sb_publishable_dk-4VsfEZPS-4cEKQ6DU9w_FmXcnzle);
} else {
  console.warn('Supabase is not configured. Gallery, reactions and comments will show demo mode.');
}

// Export for other scripts
window.APP_CONFIG = {
  supabase,
  isConfigured: !!supabase,
  villageName: 'Goth Chakar Khan Panhwar',
  sindhiName: 'ڳوٺ چاڪر خان پنھور'
};
