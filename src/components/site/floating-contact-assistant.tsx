"use client";

import { ChevronRight, FileText, MessageCircle } from "lucide-react";
import { useEffect, useId, useRef, useState, type ComponentType } from "react";

import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  XIcon,
} from "@/components/site/social-icons";
import { Link } from "@/i18n/navigation";

type AssistantItem = {
  label: string;
  href: string | null;
  icon: ComponentType<{ className?: string }>;
};

export function FloatingContactAssistant() {
  const dialogId = useId();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const launcherRef = useRef<HTMLButtonElement | null>(null);
  const [open, setOpen] = useState(false);

  const items: AssistantItem[] = [
    { label: "Facebook", href: null, icon: FacebookIcon },
    { label: "X", href: null, icon: XIcon },
    { label: "LinkedIn", href: null, icon: LinkedInIcon },
    { label: "Instagram", href: null, icon: InstagramIcon },
    { label: "Request a quote", href: "/pages/request-quote", icon: FileText },
  ];

  useEffect(() => {
    if (!open) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        launcherRef.current?.focus();
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target;

      if (!(target instanceof Node)) {
        return;
      }

      if (
        dialogRef.current?.contains(target) ||
        launcherRef.current?.contains(target)
      ) {
        return;
      }

      setOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    dialogRef.current
      ?.querySelector<HTMLElement>('a[href]')
      ?.focus();

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [open]);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open ? (
        <div
          ref={dialogRef}
          aria-label="Contact assistant"
          className="w-[15.5rem] rounded-[1.35rem] border border-[#e5e2d8] bg-white/96 p-2 shadow-[0_18px_44px_rgba(24,32,28,0.18)] backdrop-blur-md"
          id={dialogId}
          role="dialog"
        >
          <div className="px-3 pb-2 pt-2 text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-[#17362f]/70">
            Quick contact
          </div>
          <div className="flex flex-col gap-1">
            {items.map(({ label, href, icon: Icon }) => {
              const rowClass =
                "flex w-full items-center justify-between gap-3 rounded-[1.05rem] px-3 py-2.5 text-[0.92rem] font-semibold transition";
              const leftClass = "flex items-center gap-2.5";
              const iconClass = "h-4 w-4 text-[#17362f]/80";

              if (href) {
                return (
                  <Link
                    key={label}
                    className={`${rowClass} bg-white text-[#17362f] hover:bg-[#f4f2eb]`}
                    href={href}
                  >
                    <span className={leftClass}>
                      <Icon className={iconClass} />
                      <span>{label}</span>
                    </span>
                    <ChevronRight
                      aria-hidden="true"
                      className="h-4 w-4 text-[#17362f]/50"
                    />
                  </Link>
                );
              }

              return (
                <span
                  key={label}
                  aria-disabled="true"
                  aria-label={label}
                  className={`${rowClass} cursor-default bg-white text-[#17362f]/55`}
                  role="button"
                  tabIndex={-1}
                >
                  <span className={leftClass}>
                    <Icon className={`${iconClass} text-[#17362f]/45`} />
                    <span>{label}</span>
                  </span>
                  <ChevronRight
                    aria-hidden="true"
                    className="h-4 w-4 text-[#17362f]/35"
                  />
                </span>
              );
            })}
          </div>
        </div>
      ) : null}

      <button
        ref={launcherRef}
        aria-controls={dialogId}
        aria-expanded={open}
        aria-label={open ? "Close contact assistant" : "Open contact assistant"}
        className="inline-flex h-12 w-12 items-center justify-center rounded-[1.2rem] border border-[#d7ddd8] bg-white text-[#17362f] shadow-[0_12px_28px_rgba(24,32,28,0.14)] transition hover:bg-[#f5f4f0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17866e]/35"
        onClick={() => setOpen((value) => !value)}
        type="button"
      >
        <MessageCircle className="h-5 w-5" />
      </button>
    </div>
  );
}
