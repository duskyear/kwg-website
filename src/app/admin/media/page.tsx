"use client";

import Image from "next/image";
import Link from "next/link";
import { useActionState, useRef, useState } from "react";
import type { FormEvent } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ADMIN_MEDIA_UPLOAD_SECTIONS,
  buildAdminMediaTargetLinks,
} from "@/lib/admin/media";
import { ADMIN_MEDIA_MAX_UPLOAD_BYTES, getAdminMediaUploadError } from "@/lib/admin/media-upload";

import {
  uploadAdminMediaAction,
  type AdminMediaUploadState,
} from "./actions";

const initialState: AdminMediaUploadState = {
  status: "idle",
};

function UploadSubmitButton() {
  return (
    <Button type="submit" variant="primary">
      Upload image
    </Button>
  );
}

export default function AdminMediaPage() {
  const [state, formAction, pending] = useActionState(uploadAdminMediaAction, initialState);
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const publicUrl = state.status === "success" ? state.publicUrl : null;
  const targetLinks =
    state.status === "success" ? state.targetLinks : publicUrl ? buildAdminMediaTargetLinks(publicUrl) : [];

  async function handleCopy() {
    if (!publicUrl) return;

    await navigator.clipboard.writeText(publicUrl);
    setCopiedUrl(publicUrl);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    const file = fileInputRef.current?.files?.[0] ?? null;
    const validationError = getAdminMediaUploadError(file);

    if (validationError) {
      event.preventDefault();
      setUploadError(validationError);
      return;
    }

    setUploadError(null);
  }

  return (
    <div className="space-y-6">
      <section className="rounded-[2rem] border border-[#d7e4dd] bg-white p-6 shadow-[0_20px_60px_rgba(18,47,40,0.08)]">
        <Badge>Media</Badge>
        <h1 className="mt-4 text-3xl font-semibold text-[#17362f]">Media upload</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[#587266]">
          Upload an image, copy the public URL, or jump straight to the matching content form
          with the URL prefilled.
        </p>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <form
          action={formAction}
          onSubmit={handleSubmit}
          className="space-y-5 rounded-[1.75rem] border border-[#d7e4dd] bg-white p-6 shadow-[0_14px_30px_rgba(18,47,40,0.05)]"
        >
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#658276]">
              Upload settings
            </p>
            <h2 className="text-xl font-semibold text-[#17362f]">Select file and destination folder</h2>
          </div>

          <label className="block space-y-2">
            <span className="text-sm font-semibold text-[#17362f]">Storage folder</span>
            <select
              name="section"
              defaultValue="products"
              className="w-full rounded-2xl border border-[#cfded5] bg-[#f8fbf9] px-4 py-3 text-sm outline-none focus:border-[#8cb09c]"
            >
              {ADMIN_MEDIA_UPLOAD_SECTIONS.map((section) => (
                <option key={section.value} value={section.value}>
                  {section.label}
                </option>
              ))}
            </select>
          </label>

          <label className="block space-y-2">
            <span className="text-sm font-semibold text-[#17362f]">Image file</span>
            <input
              ref={fileInputRef}
              name="file"
              type="file"
              accept="image/*"
              className="block w-full rounded-2xl border border-dashed border-[#cfded5] bg-white px-4 py-4 text-sm text-[#658276] file:mr-4 file:rounded-full file:border-0 file:bg-[#17362f] file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white"
            />
            <p className="text-xs text-[#658276]">
              Recommended maximum size: {ADMIN_MEDIA_MAX_UPLOAD_BYTES / (1024 * 1024)} MB.
            </p>
          </label>

          <div className="flex items-center gap-3">
            <UploadSubmitButton />
            {pending ? <span className="text-sm text-[#658276]">Uploading...</span> : null}
          </div>

          {state.status === "error" ? (
            <p className="rounded-2xl bg-[#fbefed] px-4 py-3 text-sm text-[#a0514a]">
              {state.error}
            </p>
          ) : null}

          {uploadError ? (
            <p className="rounded-2xl bg-[#fbefed] px-4 py-3 text-sm text-[#a0514a]">
              {uploadError}
            </p>
          ) : null}
        </form>

        <div className="space-y-5 rounded-[1.75rem] border border-[#d7e4dd] bg-white p-6 shadow-[0_14px_30px_rgba(18,47,40,0.05)]">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#658276]">
              Uploaded result
            </p>
            <h2 className="text-xl font-semibold text-[#17362f]">Preview and form shortcuts</h2>
          </div>

          {state.status === "success" ? (
            <div className="space-y-4">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[1.5rem] bg-[#f4faf6]">
                <Image
                  src={state.publicUrl}
                  alt={state.fileName}
                  fill
                  sizes="(max-width: 1023px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>

              <div className="space-y-2 rounded-2xl bg-[#f4faf6] p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#658276]">
                  Public URL
                </p>
                <p className="break-all text-sm text-[#17362f]">{state.publicUrl}</p>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button type="button" variant="ghost" onClick={handleCopy}>
                  Copy URL
                </Button>
                {copiedUrl === publicUrl ? (
                  <span className="self-center text-sm text-[#658276]">Copied to clipboard.</span>
                ) : null}
              </div>

              <div className="space-y-3">
                <p className="text-sm font-semibold text-[#17362f]">Send to editor</p>
                <div className="flex flex-wrap gap-3">
                  {targetLinks.map((link) => (
                    <Button key={link.href} asChild variant="ghost">
                      <Link href={link.href}>{link.label}</Link>
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-[1.5rem] bg-[#f4faf6] p-5 text-sm leading-6 text-[#587266]">
              Upload a file to generate a public URL and open the matching content editor with that
              URL prefilled.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
