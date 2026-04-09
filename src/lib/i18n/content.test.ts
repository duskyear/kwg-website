import { describe, expect, it } from "vitest";

import {
  getLocalizedArrayValue,
  getLocalizedValue,
  localizeEntity,
} from "@/lib/i18n/content";
import type { Locale } from "@/lib/i18n/config";

describe("getLocalizedValue", () => {
  it("returns the requested locale when present", () => {
    const record = {
      title_en: "Industrial Innovation",
      title_de: "Industrielle Innovation",
    };

    expect(getLocalizedValue(record, "title", "de")).toBe(
      "Industrielle Innovation",
    );
  });

  it("falls back to English when the requested locale is missing", () => {
    const record = {
      title_en: "Industrial Innovation",
      title_pl: "",
    };

    expect(getLocalizedValue(record, "title", "pl")).toBe(
      "Industrial Innovation",
    );
  });

  it("returns null when neither requested locale nor English has a value", () => {
    const record = {
      title_en: "",
      title_zh: "",
    };

    expect(getLocalizedValue(record, "title", "zh")).toBeNull();
  });
});

describe("localizeEntity", () => {
  it("maps multilingual fields into normalized locale-aware keys", () => {
    const entity = {
      id: "hero",
      title_en: "Precision Engineered",
      title_zh: "精密制造",
      summary_en: "Global supply chain solutions",
      summary_zh: "全球供应链解决方案",
    };

    expect(
      localizeEntity(entity, "zh" satisfies Locale, ["title", "summary"]),
    ).toEqual({
      id: "hero",
      title: "精密制造",
      summary: "全球供应链解决方案",
    });
  });
});

describe("getLocalizedArrayValue", () => {
  it("returns localized arrays when available", () => {
    const record = {
      tags_en: ["Global sourcing", "Production control"],
      tags_de: ["Globale Beschaffung", "Produktionskontrolle"],
    };

    expect(getLocalizedArrayValue(record, "tags", "de")).toEqual([
      "Globale Beschaffung",
      "Produktionskontrolle",
    ]);
  });

  it("falls back to English arrays when localized arrays are missing", () => {
    const record = {
      tags_en: ["Global sourcing", "Production control"],
      tags_pl: [],
    };

    expect(getLocalizedArrayValue(record, "tags", "pl")).toEqual([
      "Global sourcing",
      "Production control",
    ]);
  });
});
