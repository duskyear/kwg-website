import type { ChangeEvent } from "react";

import { buildAdminImagePath } from "@/lib/admin/storage";

export function ImageField({
  label,
  section,
  value,
  onChange,
}: {
  label: string;
  section: string;
  value?: string | null;
  onChange?: (nextValue: string | null) => void;
}) {
  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    onChange?.(buildAdminImagePath(section, file.name));
  }

  return (
    <label className="block space-y-2">
      <span className="text-sm font-semibold text-[#17362f]">{label}</span>
      <div className="rounded-[1.25rem] border border-dashed border-[#cfded5] bg-white px-4 py-4">
        {value ? (
          <p className="break-all text-sm text-[#376355]">{value}</p>
        ) : (
          <p className="text-sm text-[#658276]">No image selected.</p>
        )}
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="mt-3 block w-full text-sm text-[#658276] file:mr-4 file:rounded-full file:border-0 file:bg-[#17362f] file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white"
        />
      </div>
    </label>
  );
}
