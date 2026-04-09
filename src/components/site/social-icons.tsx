import type { ComponentType } from "react";

export type SiteSocialIcon = ComponentType<{ className?: string }>;

export function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M13.5 22v-8.1h2.7l.4-3.2h-3.1V8.6c0-.9.2-1.6 1.6-1.6H17V4.1c-.3 0-.9-.1-1.9-.1-3 0-4.9 1.8-4.9 5.1v1.6H7.5v3.2h2.7V22h3.3Z" />
    </svg>
  );
}

export function XIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M18.8 4.9h-2.1l-4.2 5-3.7-5H4.9l5.6 7.5-5.3 6.7h2.1l4.5-5.4 4 5.4h4.5l-5.9-7.9 4.4-6.3Zm-2.8 11.7h-1.2L8 5.8h1.2l6.8 10.8Z" />
    </svg>
  );
}

export function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M5.4 8.5A1.9 1.9 0 1 1 5.4 4.7a1.9 1.9 0 0 1 0 3.8Zm-1.6 1.4h3.2V20H3.8V9.9Zm5.2 0h3.1v1.4h.1c.4-.8 1.5-1.7 3.2-1.7 3.4 0 4 2.2 4 5.2V20h-3.2v-4.5c0-1.1 0-2.4-1.5-2.4s-1.7 1.1-1.7 2.3V20H9V9.9Z" />
    </svg>
  );
}

export function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}
