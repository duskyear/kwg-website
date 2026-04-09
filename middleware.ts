import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";

import { routing } from "@/i18n/routing";
import { getAdminRouteRedirectPath } from "@/lib/admin/guard";
import { isAdminEmailAllowed } from "@/lib/admin/auth";
import { createMiddlewareSupabaseContext } from "@/lib/supabase/proxy";
import { getSupabaseAdminServerClient } from "@/lib/supabase/admin-server";

const handleI18n = createMiddleware(routing);

async function checkAdminAccess(request: NextRequest) {
  const { response, supabase } = await createMiddlewareSupabaseContext(request);

  if (!supabase) {
    return { response, hasSession: false, isAllowed: false };
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user?.email) {
    return { response, hasSession: false, isAllowed: false };
  }

  const adminClient = getSupabaseAdminServerClient();
  if (!adminClient) {
    const bootstrapEmail = process.env.ADMIN_BOOTSTRAP_EMAIL ?? "";
    return {
      response,
      hasSession: true,
      isAllowed:
        bootstrapEmail.length > 0 &&
        isAdminEmailAllowed(user.email, [
          { email: bootstrapEmail, is_active: true },
        ]),
    };
  }

  const { data: users, error } = await adminClient
    .from("admin_users")
    .select("email,is_active")
    .eq("is_active", true);

  if (error) {
    const bootstrapEmail = process.env.ADMIN_BOOTSTRAP_EMAIL ?? "";
    return {
      response,
      hasSession: true,
      isAllowed:
        bootstrapEmail.length > 0 &&
        user.email.toLowerCase() === bootstrapEmail.toLowerCase(),
    };
  }

  return {
    response,
    hasSession: true,
    isAllowed: isAdminEmailAllowed(user.email, (users ?? []) as { email: string; is_active: boolean }[]),
  };
}

export default async function middleware(request: NextRequest) {
  if (!request.nextUrl.pathname.startsWith("/admin")) {
    return handleI18n(request);
  }

  const { response, hasSession, isAllowed } = await checkAdminAccess(request);
  const redirectPath = getAdminRouteRedirectPath(
    request.nextUrl.pathname,
    hasSession,
    isAllowed,
  );

  if (redirectPath) {
    return NextResponse.redirect(new URL(redirectPath, request.url));
  }

  return response;
}

export const config = {
  matcher: ["/((?!api|trpc|_next|_vercel|.*\\..*).*)"],
};
