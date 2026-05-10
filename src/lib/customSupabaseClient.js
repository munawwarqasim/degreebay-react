import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://xqsyzokgonsqrkbdmwtr.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inhxc3l6b2tnb25zcXJrYmRtd3RyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTMyODc2MTQsImV4cCI6MjA2ODg2MzYxNH0.22EsBTOTWQjxFDygBdi5Y5cXnicEtcFynAjccx-_azE';

const customSupabaseClient = createClient(supabaseUrl, supabaseAnonKey);

export default customSupabaseClient;

export { 
    customSupabaseClient,
    customSupabaseClient as supabase,
};
