import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

const SUPABASE_URL = 'https://diokmbabkexurwhuinuj.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_z8vHrUjbFYgVuYh3eLCXHQ_Jl0UBprF';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// SHA-256 hash utility
export async function sha256(message) {
    const msgBuffer = new TextEncoder().encode(message);
    const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}
