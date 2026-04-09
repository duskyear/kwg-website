import { describe, expect, it } from "vitest";

import {
  ADMIN_MEDIA_MAX_UPLOAD_BYTES,
  getAdminMediaUploadError,
} from "./media-upload";

describe("admin media upload validation", () => {
  it("rejects files above the configured upload limit", () => {
    const file = new File([new Uint8Array(ADMIN_MEDIA_MAX_UPLOAD_BYTES + 1)], "hero.jpg", {
      type: "image/jpeg",
    });

    expect(getAdminMediaUploadError(file)).toBe(
      "The selected image is too large. Choose a file smaller than 18 MB.",
    );
  });

  it("allows files inside the upload limit", () => {
    const file = new File([new Uint8Array(ADMIN_MEDIA_MAX_UPLOAD_BYTES)], "hero.jpg", {
      type: "image/jpeg",
    });

    expect(getAdminMediaUploadError(file)).toBeNull();
  });
});
