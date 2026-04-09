export function getAdminRouteRedirectPath(
  pathname: string,
  hasSession: boolean,
  isAllowed: boolean,
) {
  if (pathname === "/admin/login") {
    if (hasSession && isAllowed) return "/admin";
    if (hasSession && !isAllowed) return "/";
    return null;
  }

  if (!hasSession) return "/admin/login";
  if (!isAllowed) return "/";
  return null;
}
