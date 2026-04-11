"use client";

import { ArrowRight } from "lucide-react";

type Props = {
  value: string;
  placeholder: string;
  sendLabel: string;
  disabled?: boolean;
  onChange: (value: string) => void;
  onSubmit: () => void;
};

export function ChatInput({
  value,
  placeholder,
  sendLabel,
  disabled,
  onChange,
  onSubmit,
}: Props) {
  return (
    <form
      className="space-y-3"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <label className="sr-only" htmlFor="kwg-chat-message">
        Message
      </label>
      <textarea
        id="kwg-chat-message"
        className="min-h-24 w-full rounded-2xl border border-[#d7e2dc] bg-white px-4 py-3 text-sm text-[#17362f] outline-none transition placeholder:text-[#97a79f] focus:border-[#136E5C] focus:ring-2 focus:ring-[#136E5C]/10"
        disabled={disabled}
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      <button
        className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#136E5C] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#0f5a4b] disabled:cursor-not-allowed disabled:opacity-70"
        disabled={disabled}
        type="submit"
      >
        {sendLabel}
        <ArrowRight className="h-4 w-4" />
      </button>
    </form>
  );
}

