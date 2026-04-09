import { describe, expect, it } from "vitest";

import { uploadAdminMedia } from "./actions";
import { ADMIN_MEDIA_MAX_UPLOAD_BYTES } from "@/lib/admin/media-upload";

describe("uploadAdminMedia", () => {
  it("uploads a file and returns a public URL", async () => {
    const calls: Array<{ path: string; contentType: string | undefined }> = [];
    let createBucketCalled = false;
    const supabase = {
      storage: {
        async listBuckets() {
          return { data: [], error: null };
        },
        async createBucket() {
          createBucketCalled = true;
          return { data: { name: "admin-uploads" }, error: null };
        },
        from() {
          return {
            async upload(path: string, file: File, options: { contentType?: string }) {
              calls.push({ path, contentType: options.contentType });
              expect(file).toBeInstanceOf(File);
              return { error: null };
            },
            getPublicUrl(path: string) {
              return { data: { publicUrl: `https://example.test/${path}` } };
            },
          };
        },
      },
    };

    const file = new File(["demo"], "demo image.png", { type: "image/png" });
    const result = await uploadAdminMedia(supabase, file, "products");

    expect(result.storagePath).toMatch(/^products\/\d{4}\/.+-demo-image\.png$/);
    expect(result.publicUrl).toBe(`https://example.test/${result.storagePath}`);
    expect(calls[0]?.contentType).toBe("image/png");
    expect(createBucketCalled).toBe(true);
  });

  it("rejects files that exceed the admin upload limit", async () => {
    let uploaded = false;
    const supabase = {
      storage: {
        async listBuckets() {
          return { data: [], error: null };
        },
        async createBucket() {
          return { data: { name: "admin-uploads" }, error: null };
        },
        from() {
          return {
            async upload() {
              uploaded = true;
              return { error: null };
            },
            getPublicUrl(path: string) {
              return { data: { publicUrl: `https://example.test/${path}` } };
            },
          };
        },
      },
    };

    const file = new File([new Uint8Array(ADMIN_MEDIA_MAX_UPLOAD_BYTES + 1)], "too-large.jpg", {
      type: "image/jpeg",
    });

    await expect(uploadAdminMedia(supabase, file, "products")).rejects.toThrow(
      "The selected image is too large. Choose a file smaller than 18 MB.",
    );
    expect(uploaded).toBe(false);
  });
});
