export function getFriendlyProductSlugError(message: string | null | undefined) {
  if (!message) {
    return null;
  }

  if (
    /duplicate key value violates unique constraint/i.test(message) ||
    /products_slug_key/i.test(message)
  ) {
    return "Product slug already exists. Please choose a different slug.";
  }

  return null;
}
