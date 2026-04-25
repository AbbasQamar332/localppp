const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_KEY || process.env.SUPABASE_ANON_KEY;

// Check if Supabase credentials are valid (not placeholders)
const isValidSupabaseUrl = supabaseUrl && !supabaseUrl.includes('placeholder');
const isValidSupabaseKey = supabaseKey && !supabaseKey.includes('placeholder');

let supabase;

if (!isValidSupabaseUrl || !isValidSupabaseKey) {
  console.warn('⚠️  Using MOCK DATABASE — Supabase credentials not configured.');
  console.warn('   Set real SUPABASE_URL and SUPABASE_SERVICE_KEY in server/.env');
  console.warn('   The server will work with in-memory data (resets on restart).');
  
  // Use mock data client
  const { mockSupabase } = require('./mockData');
  supabase = mockSupabase;
} else {
  supabase = createClient(supabaseUrl, supabaseKey);
}

module.exports = supabase;
