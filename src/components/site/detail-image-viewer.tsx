"use client";

import { X } from "lucide-react";
import { useEffect, useState } from "react";

export function DetailImageViewer({
  src,
  alt,
  title,
  caption,
}: {
  src: string;
  alt: string;
  title?: string | null;
  caption?: string | null;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group block w-full overflow-hidden rounded-[1.5rem] border border-[#e1ebe4] bg-white shadow-[0_14px_30px_rgba(18,47,40,0.06)]"
        aria-label={`Open ${alt}`}
      >
        <img
          src={src}
          alt={alt}
          className="block h-auto w-full bg-[#f5f8f6] object-contain transition duration-200 group-hover:scale-[1.01]"
        />
      </button>
      {(title || caption) && (
        <div className="space-y-1 px-1">
          {title ? <p className="text-base font-semibold text-[#16342d]">{title}</p> : null}
          {caption ? <p className="text-sm text-[#5b7168]">{caption}</p> : null}
        </div>
      )}
      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-auto bg-[#0d201b]/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={alt}
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#17362f]"
            aria-label="Close image viewer"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="w-full max-w-5xl overflow-hidden rounded-[1.5rem] bg-white shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
            <img src={src} alt={alt} className="block h-auto w-full bg-white object-contain" />
            {(title || caption) ? (
              <div className="space-y-1 px-5 py-4">
                {title ? <p className="text-lg font-semibold text-[#16342d]">{title}</p> : null}
                {caption ? <p className="text-sm text-[#5b7168]">{caption}</p> : null}
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </>
  );
}
