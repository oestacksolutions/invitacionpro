import { createClient } from '@supabase/supabase-js';
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
const ready = Boolean(url && key && url.startsWith('http'));
export const supabaseAdmin = ready ? createClient(url, key) : null;
