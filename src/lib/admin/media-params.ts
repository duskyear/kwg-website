type AdminMediaSearchParams =
  | Promise<Record<string, string | string[] | undefined> | undefined>
  | Record<string, string | string[] | undefined>
  | undefined;

export async function readAdminMediaSearchParams(searchParams: AdminMediaSearchParams) {
  const params = await searchParams;
  const mediaUrl = params?.mediaUrl;
  const target = params?.target;

  return {
    mediaUrl: typeof mediaUrl === "string" && mediaUrl.trim() ? mediaUrl : null,
    target: typeof target === "string" && target.trim() ? target : null,
  };
}
