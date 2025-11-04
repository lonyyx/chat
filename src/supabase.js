import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://nbwwncrixnlcllxozqis.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5id3duY3JpeG5sY2xseG96cWlzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTYyMDEwODQsImV4cCI6MjA3MTc3NzA4NH0.Vqm-0Gox_XdbTyIVunNjfIgdCuxmx1RnemRMmZ-r7vA";

export const supabase = createClient(supabaseUrl, supabaseKey);
