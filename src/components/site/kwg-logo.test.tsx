import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { KwgLogo } from "./kwg-logo";

describe("KwgLogo", () => {
  it("renders the shared brand image without cropping", () => {
    render(<KwgLogo />);

    const logo = screen.getByRole("img", { name: "KWG logo" });
    const image = logo.querySelector("img");

    expect(image).not.toBeNull();
    expect(image).toHaveAttribute("src", expect.stringContaining("/kwg-logo.png"));
    expect(image).toHaveAttribute("alt", "");
  });
});
