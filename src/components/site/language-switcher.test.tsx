import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { LanguageSwitcher } from "@/components/site/language-switcher";

vi.mock("next-intl", () => ({
  useLocale: () => "en",
}));

vi.mock("@/lib/i18n/pathnames", () => ({
  buildLocaleSwitchHref: () => "/en",
}));

describe("LanguageSwitcher", () => {
  it("renders desktop and mobile locale controls", () => {
    render(<LanguageSwitcher />);

    expect(
      screen.getByTestId("language-switcher-desktop"),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "EN" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "中文" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "DE" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "PL" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /language selector/i }));

    expect(
      screen.getByTestId("language-switcher-mobile-panel"),
    ).toBeInTheDocument();
  });
});
