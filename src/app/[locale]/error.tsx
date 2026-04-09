"use client";

export default function LocaleError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f3f7f4] px-4">
      <div className="max-w-xl rounded-[2rem] border border-[#d7e2dc] bg-white p-10 text-center shadow-[0_22px_50px_rgba(35,68,54,0.08)]">
        <h1 className="text-3xl font-semibold text-[#17362f]">
          Unable to render the page
        </h1>
        <p className="mt-4 text-sm leading-7 text-[#5b7168]">
          {error.message ||
            "An unexpected rendering error occurred while loading CMS-driven content."}
        </p>
        <button
          className="mt-6 rounded-full bg-[#d2e655] px-5 py-3 text-sm font-semibold text-[#17362f]"
          onClick={reset}
          type="button"
        >
          Retry
        </button>
      </div>
    </main>
  );
}
