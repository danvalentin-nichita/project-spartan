import { defineConfig } from "drizzle-kit";

export default defineConfig({
  // 1. Where your schema file lives
  schema: "./lib/schema.ts", 
  
  // 2. Where you want the migration files to be saved
  out: "./drizzle", 
  
  // 3. We're using PostgreSQL (Supabase)
  dialect: "postgresql",
  
  // 4. Pointing to your local Supabase instance
  dbCredentials: {
    url: "postgresql://postgres:postgres@localhost:54322/postgres",
  },
  
  // 5. Makes Drizzle be strict about your schema changes
  verbose: true,
  strict: true,
});