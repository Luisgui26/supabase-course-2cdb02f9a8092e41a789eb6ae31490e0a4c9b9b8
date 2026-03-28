import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  "https://arncmtbcmrhnbxgajutk.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFybmNtdGJjbXJobmJ4Z2FqdXRrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ2Mjg1NjIsImV4cCI6MjA5MDIwNDU2Mn0.RdTxqyyaWN5Hd_MPINx0DtZwUdL42IDBCOg37PoCNtg"
);
