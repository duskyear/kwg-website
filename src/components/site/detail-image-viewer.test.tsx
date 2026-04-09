import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { DetailImageViewer } from "./detail-image-viewer";

vi.mock("next/image", () => ({
  default: ({
    alt,
    src,
    fill: _fill,
    ...props
  }: {
    alt: string;
    src: string;
    [key: string]: unknown;
  }) => <img alt={alt} src={src} {...props} />,
}));

describe("DetailImageViewer", () => {
  it("does not lock brochure images into a fixed aspect ratio", () => {
    const { container } = render(
      <DetailImageViewer
        src="https://example.com/brochure.jpg"
        alt="Brochure page"
        title="Brochure"
        caption="Long image"
      />,
    );

    expect(screen.getByAltText("Brochure page")).toBeInTheDocument();
    expect(container.querySelector(".aspect-\\[4\\/5\\]")).toBeNull();
    expect(container.querySelector(".sm\\:aspect-\\[16\\/10\\]")).toBeNull();
  });
});
