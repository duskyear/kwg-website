import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";

import { getSupabaseEnv, isSupabaseConfigured } from "@/lib/supabase/env";

type SupabaseServerClient = SupabaseClient;

const clientPromisesByCookieStore = new WeakMap<
  object,
  Promise<SupabaseServerClient | null>
>();

export async function getSupabaseServerClient(): Promise<SupabaseServerClient | null> {
  if (!isSupabaseConfigured()) {
    return null;
  }

  const { url, anonKey } = getSupabaseEnv();
  const cookieStore = await cookies();
  const cachedPromise = clientPromisesByCookieStore.get(cookieStore as object);

  if (cachedPromise) {
    return cachedPromise;
  }

  const clientPromise: Promise<SupabaseServerClient | null> = Promise.resolve(
    createServerClient(url!, anonKey!, {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            for (const { name, value, options } of cookiesToSet) {
              cookieStore.set(name, value, options);
            }
          } catch {
            // Server components can only read cookies; middleware and actions can write.
          }
        },
      },
    }),
  );

  clientPromisesByCookieStore.set(cookieStore as object, clientPromise);
  return clientPromise;
}
