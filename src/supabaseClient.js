// src/supabaseClient.js
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://hbvpbxhlpysfxaadncxj.supabase.co"; 
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhidnBieGhscHlzZnhhYWRuY3hqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA3ODExNDYsImV4cCI6MjA3NjM1NzE0Nn0.xyddwDqbQ4ceW828C25mIjH3HteGIbx_owHbLur-0h4";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
