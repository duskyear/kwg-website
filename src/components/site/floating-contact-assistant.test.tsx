import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { FloatingContactAssistant } from "@/components/site/floating-contact-assistant";

vi.mock("next/navigation", () => ({
  usePathname: () => "/en",
}));

describe("FloatingContactAssistant", () => {
  it("opens a chat panel with quick actions and an input", async () => {
    const user = userEvent.setup();

    const { container } = render(<FloatingContactAssistant />);

    expect(container.firstElementChild).toHaveClass("bottom-5");
    expect(
      screen.getByRole("button", { name: "Open AI assistant" }),
    ).toBeInTheDocument();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Open AI assistant" }));

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByText("Need help with KWG?")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "What products do you offer?" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Do you support OEM customization?" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "How can I request a quote?" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "Message" })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Close AI assistant" }));

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Open AI assistant" }),
    ).toHaveFocus();
  });
});

