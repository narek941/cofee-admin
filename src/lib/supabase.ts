import { createClient } from '@supabase/supabase-js';

// Supabase project configuration
const SUPABASE_URL = 'https://yilqzjmgedlbfljlyaok.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_XvbSbxbfVKgJUcR1vUSekg_i_hvbch_';

// For admin, you might want to use a service role key for full access
// For now, using the same anon key - you should set up proper RLS policies
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export type SupabaseClient = typeof supabase;

