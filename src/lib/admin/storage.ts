export function buildAdminImagePath(section: string, fileName: string) {
  const year = new Date().getUTCFullYear();
  const baseName = fileName.split(/[/\\]/).pop() ?? fileName;
  const dotIndex = baseName.lastIndexOf(".");
  const namePart = dotIndex > 0 ? baseName.slice(0, dotIndex) : baseName;
  const extensionPart = dotIndex > 0 ? baseName.slice(dotIndex + 1) : "";

  const safeBaseName = namePart
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  const safeExtension = extensionPart
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "");

  const safeName = safeExtension
    ? `${safeBaseName || "file"}.${safeExtension}`
    : safeBaseName || "file";

  return `${section}/${year}/${Date.now()}-${safeName}`;
}
