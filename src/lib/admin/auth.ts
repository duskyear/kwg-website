export interface AdminUserRecord {
  email: string;
  is_active: boolean;
}

export function isAdminEmailAllowed(
  email: string | null | undefined,
  users: AdminUserRecord[],
) {
  if (!email) return false;

  return users.some(
    (user) => user.is_active && user.email.toLowerCase() === email.toLowerCase(),
  );
}

export function getAdminRedirectPath(input: {
  hasSession: boolean;
  isAllowed: boolean;
}) {
  if (!input.hasSession) return "/admin/login";
  if (!input.isAllowed) return "/";
  return null;
}
