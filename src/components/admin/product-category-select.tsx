import type { ProductCategoryRecord } from "@/types/cms";

function getCategoryLabel(category: ProductCategoryRecord) {
  return (
    category.title_en ??
    category.title_zh ??
    category.title_de ??
    category.title_pl ??
    category.slug
  );
}

export function ProductCategorySelect({
  categories,
  value,
  name = "category_id",
  label = "Category",
  placeholder = "Select category",
  required = false,
}: {
  categories: ProductCategoryRecord[];
  value?: string | null;
  name?: string;
  label?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <label className="space-y-2">
      <span className="text-sm font-semibold text-[#17362f]">{label}</span>
      <select
        name={name}
        defaultValue={value ?? ""}
        required={required}
        className="w-full rounded-2xl border border-[#cfded5] bg-[#f8fbf9] px-4 py-3 text-sm outline-none ring-0 focus:border-[#8cb09c]"
      >
        <option value="">{placeholder}</option>
        {categories.map((category) => (
          <option key={category.id} value={category.id}>
            {getCategoryLabel(category)}
          </option>
        ))}
      </select>
    </label>
  );
}
