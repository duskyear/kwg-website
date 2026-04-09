const DEFAULT_REMOTE_IMAGE_HOSTNAMES = [
  "images.unsplash.com",
  "plus.unsplash.com",
] as const;

function resolveHostname(url?: string) {
  if (!url) {
    return null;
  }

  try {
    return new URL(url).hostname;
  } catch {
    return null;
  }
}

export function getRemoteImageHostnames(
  supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL,
) {
  const hostnames = new Set<string>(DEFAULT_REMOTE_IMAGE_HOSTNAMES);
  const supabaseHostname = resolveHostname(supabaseUrl);

  if (supabaseHostname) {
    hostnames.add(supabaseHostname);
  }

  return [...hostnames];
}

export function buildRemoteImagePatterns(
  supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL,
) {
  return getRemoteImageHostnames(supabaseUrl).map((hostname) => ({
    protocol: "https" as const,
    hostname,
  }));
}
