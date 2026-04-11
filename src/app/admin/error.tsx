"use client";

import Link from "next/link";

export default function AdminError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f3f7f4] px-4">
      <div className="max-w-xl rounded-[2rem] border border-[#d7e2dc] bg-white p-10 text-center shadow-[0_22px_50px_rgba(35,68,54,0.08)]">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#658276]">
          Admin error
        </p>
        <h1 className="mt-4 text-3xl font-semibold text-[#17362f]">
          Could not complete the action
        </h1>
        <p className="mt-4 text-sm leading-7 text-[#5b7168]">
          {error.message ||
            "An unexpected admin error occurred while saving content."}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            className="rounded-full bg-[#d2e655] px-5 py-3 text-sm font-semibold text-[#17362f]"
            onClick={reset}
            type="button"
          >
            Retry
          </button>
          <Link
            href="/admin/products"
            className="rounded-full border border-[#d7e2dc] px-5 py-3 text-sm font-semibold text-[#17362f]"
          >
            Back to products
          </Link>
        </div>
      </div>
    </main>
  );
}
