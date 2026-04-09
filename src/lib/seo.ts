import type { Metadata } from "next";

export function buildMetadata({
  title,
  description,
}: {
  title: string | null | undefined;
  description: string | null | undefined;
}): Metadata {
  const resolvedTitle = title?.trim() || "KWG Industrial";
  const resolvedDescription =
    description?.trim() ||
    "Multilingual industrial company website powered by Next.js and Supabase.";

  return {
    title: resolvedTitle,
    description: resolvedDescription,
    openGraph: {
      title: resolvedTitle,
      description: resolvedDescription,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description: resolvedDescription,
    },
  };
}
