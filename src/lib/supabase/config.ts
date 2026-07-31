// True once Supabase credentials are present. Lets the app run on mock data
// (auth + writes disabled) until the project is provisioned. Reads only
// NEXT_PUBLIC_* vars so it works on both server and client.
export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

export const NOT_CONFIGURED_MESSAGE =
  "The database isn't connected yet. Add your Supabase credentials to .env (see SETUP.md) to enable accounts.";
