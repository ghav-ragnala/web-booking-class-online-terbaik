import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ijwamlqrmvalsbacntea.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imlqd2FtbHFybXZhbHNiYWNudGVhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTMyNjc3OTQsImV4cCI6MjA2ODg0Mzc5NH0.if5HjgS5Bc-XYQFgi_oVhfydxy3NqSD2mS-qKIW0hWQ';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
