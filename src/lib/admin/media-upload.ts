export const ADMIN_MEDIA_MAX_UPLOAD_BYTES = 18 * 1024 * 1024;

function formatUploadLimit(bytes: number) {
  const megabytes = bytes / (1024 * 1024);
  return `${megabytes} MB`;
}

export function getAdminMediaUploadError(
  file: File | null | undefined,
  maxBytes: number = ADMIN_MEDIA_MAX_UPLOAD_BYTES,
) {
  if (!(file instanceof File) || file.size <= 0) {
    return "Select an image file before uploading.";
  }

  if (file.size > maxBytes) {
    return `The selected image is too large. Choose a file smaller than ${formatUploadLimit(maxBytes)}.`;
  }

  return null;
}
