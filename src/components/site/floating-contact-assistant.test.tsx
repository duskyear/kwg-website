import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { FloatingContactAssistant } from "@/components/site/floating-contact-assistant";

vi.mock("@/i18n/navigation", () => ({
  Link: ({
    children,
    href,
    ...props
  }: {
    children?: ReactNode;
    href?: string;
    [key: string]: unknown;
  }) => <a href={href} {...props}>{children}</a>,
}));

describe("FloatingContactAssistant", () => {
  it("renders a launcher that toggles a panel with five actions", async () => {
    const user = userEvent.setup();

    const { container } = render(<FloatingContactAssistant />);

    expect(container.firstElementChild).toHaveClass("bottom-5");

    expect(
      screen.getByRole("button", { name: "Open contact assistant" }),
    ).toBeInTheDocument();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: "Open contact assistant" }),
    );

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Request a quote" })).toHaveFocus();

    expect(screen.getByRole("link", { name: "Request a quote" })).toHaveAttribute(
      "href",
      "/pages/request-quote",
    );

    expect(screen.getByRole("button", { name: "Facebook" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "X" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "LinkedIn" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Instagram" })).toBeInTheDocument();

    await user.keyboard("{Escape}");

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Open contact assistant" }),
    ).toHaveFocus();
  });
});
