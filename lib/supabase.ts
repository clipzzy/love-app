import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://lbitzishvpztcwijxfhy.supabase.co"
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxiaXR6aXNodnB6dGN3aWp4Zmh5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE2OTc2NDcsImV4cCI6MjA4NzI3MzY0N30.ySz3v-Uw0k36wKcYqvTc3mbr5b8vW5V4qHaqnFQ0W1U"

export const supabase = createClient(supabaseUrl, supabaseAnonKey)