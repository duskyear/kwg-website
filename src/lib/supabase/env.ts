export function getSupabaseEnv() {
  const anonKey =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY;

  return {
    url: process.env.NEXT_PUBLIC_SUPABASE_URL,
    anonKey,
  };
}

export function getSupabaseServiceRoleKey() {
  return process.env.SUPABASE_SERVICE_ROLE_KEY;
}

export function isSupabaseConfigured() {
  const { url, anonKey } = getSupabaseEnv();
  return Boolean(url && anonKey);
}

export function isSupabaseAdminConfigured() {
  const { url } = getSupabaseEnv();
  return Boolean(url && getSupabaseServiceRoleKey());
}

export function isMockCmsPreviewEnabled() {
  const explicit = process.env.NEXT_PUBLIC_ENABLE_MOCK_CMS;

  if (explicit === "true") return true;
  if (explicit === "false") return false;

  return process.env.NODE_ENV !== "production";
}
