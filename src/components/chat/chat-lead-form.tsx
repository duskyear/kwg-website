"use client";

import { useState } from "react";

type Props = {
  title: string;
  body: string;
  submitLabel: string;
  cancelLabel: string;
  sendingLabel: string;
  onCancel: () => void;
  onSubmit: (input: {
    name?: string;
    email: string;
    company?: string;
    phone?: string;
    country?: string;
    requirement: string;
  }) => Promise<void>;
};

export function ChatLeadForm({
  title,
  body,
  submitLabel,
  cancelLabel,
  sendingLabel,
  onCancel,
  onSubmit,
}: Props) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("");
  const [requirement, setRequirement] = useState("");
  const [sending, setSending] = useState(false);

  return (
    <section className="rounded-3xl border border-[#d7e2dc] bg-[#f7faf7] p-4">
      <h3 className="text-sm font-semibold text-[#17362f]">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-[#587266]">{body}</p>
      <form
        className="mt-4 space-y-3"
        onSubmit={async (event) => {
          event.preventDefault();
          setSending(true);
          try {
            await onSubmit({
              name: name.trim() || undefined,
              email: email.trim(),
              company: company.trim() || undefined,
              phone: phone.trim() || undefined,
              country: country.trim() || undefined,
              requirement: requirement.trim(),
            });
          } finally {
            setSending(false);
          }
        }}
      >
        <input
          className="w-full rounded-2xl border border-[#d7e2dc] bg-white px-4 py-3 text-sm"
          placeholder="Name"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
        <input
          className="w-full rounded-2xl border border-[#d7e2dc] bg-white px-4 py-3 text-sm"
          placeholder="Email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        <input
          className="w-full rounded-2xl border border-[#d7e2dc] bg-white px-4 py-3 text-sm"
          placeholder="Company"
          value={company}
          onChange={(event) => setCompany(event.target.value)}
        />
        <div className="grid gap-3 md:grid-cols-2">
          <input
            className="w-full rounded-2xl border border-[#d7e2dc] bg-white px-4 py-3 text-sm"
            placeholder="Phone"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
          />
          <input
            className="w-full rounded-2xl border border-[#d7e2dc] bg-white px-4 py-3 text-sm"
            placeholder="Country"
            value={country}
            onChange={(event) => setCountry(event.target.value)}
          />
        </div>
        <textarea
          className="min-h-24 w-full rounded-2xl border border-[#d7e2dc] bg-white px-4 py-3 text-sm"
          placeholder="Requirement"
          value={requirement}
          onChange={(event) => setRequirement(event.target.value)}
        />
        <div className="flex gap-2">
          <button
            className="rounded-full bg-[#136E5C] px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-70"
            disabled={sending}
            type="submit"
          >
            {sending ? sendingLabel : submitLabel}
          </button>
          <button
            className="rounded-full border border-[#d7e2dc] bg-white px-4 py-2.5 text-sm font-semibold text-[#17362f]"
            type="button"
            onClick={onCancel}
          >
            {cancelLabel}
          </button>
        </div>
      </form>
    </section>
  );
}

