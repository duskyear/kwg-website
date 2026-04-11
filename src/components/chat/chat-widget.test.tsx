import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { ChatWidget } from "./chat-widget";

vi.mock("next/navigation", () => ({
  usePathname: () => "/en/products/pump-a",
}));

describe("ChatWidget", () => {
  it("shows page-aware product quick actions", async () => {
    const user = userEvent.setup();

    render(<ChatWidget />);

    await user.click(
      screen.getByRole("button", { name: "Open AI assistant" }),
    );

    expect(
      screen.getByRole("button", { name: "Is this product suitable for my project?" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Do you support customization?" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Can I request technical details?" }),
    ).toBeInTheDocument();
  });
});

