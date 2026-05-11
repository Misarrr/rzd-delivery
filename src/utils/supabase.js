import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://pimjfawcjhxufmvxgcom.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBpbWpmYXdjamh4dWZtdnhnY29tIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg0NzI2NjgsImV4cCI6MjA5NDA0ODY2OH0.1ZIsTX0-6z6o6ta1jExGHx86RlssLxtnNal5Y9GrHP4';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
