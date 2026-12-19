// ============================================
// SUPABASE CONFIGURATION
// ============================================
// 1. Create a free project at https://supabase.com
// 2. Go to Project Settings → API
// 3. Copy your Project URL and anon/public key
// 4. Paste them below
// 5. NEVER put the service_role key here (it is secret)

const SUPABASE_URL = 'https://ngopzyygimpavbigmvfs.supabase.co';          // e.g. https://xxxxx.supabase.co
const SUPABASE_ANON_KEY = 'sb_publishable_qaYM-c5AlmlDU1Ce7BLL8g_swe3G-Te';       // public anon key only

// Initialize Supabase client (only if configured)
let supabase = null;

if (SUPABASE_URL !== 'https://ngopzyygimpavbigmvfs.supabase.co' && sb_publishable_qaYM-c5AlmlDU1Ce7BLL8g_swe3G-Te !== 'YOUR_SUPABASE_ANON_KEY') {
  supabase = window.supabase.createClient(https://ngopzyygimpavbigmvfs.supabase.co, sb_publishable_qaYM-c5AlmlDU1Ce7BLL8g_swe3G-Te);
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
