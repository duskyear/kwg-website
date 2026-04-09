"use server";

import { buildAdminMediaTargetLinks, ADMIN_MEDIA_BUCKET } from "@/lib/admin/media";
import { getAdminMediaUploadError } from "@/lib/admin/media-upload";
import { buildAdminImagePath } from "@/lib/admin/storage";
import { getSupabaseAdminServerClient } from "@/lib/supabase/admin-server";

export type AdminMediaUploadState =
  | {
      status: "idle";
    }
  | {
      status: "error";
      error: string;
    }
  | {
      status: "success";
      fileName: string;
      storagePath: string;
      publicUrl: string;
      targetLinks: Array<{ label: string; href: string }>;
    };

type SupabaseStorageClient = {
  storage: {
    listBuckets(): Promise<{
      data: Array<{ name: string }> | null;
      error: { message: string } | null;
    }>;
    createBucket(
      bucketName: string,
      options: { public: boolean },
    ): Promise<{
      data: { name: string } | null;
      error: { message: string } | null;
    }>;
    from(bucket: string): {
      upload(
        path: string,
        file: File,
        options: { contentType?: string; upsert?: boolean },
      ): Promise<{ error: { message: string } | null }>;
      getPublicUrl(path: string): { data: { publicUrl: string } };
    };
  };
};

async function ensureAdminMediaBucket(supabase: SupabaseStorageClient) {
  const { data, error } = await supabase.storage.listBuckets();
  if (error) {
    throw new Error(error.message);
  }

  if (data?.some((bucket) => bucket.name === ADMIN_MEDIA_BUCKET)) {
    return;
  }

  const { error: createError } = await supabase.storage.createBucket(ADMIN_MEDIA_BUCKET, {
    public: true,
  });

  if (createError) {
    throw new Error(createError.message);
  }
}

function readFileFromFormData(formData: FormData) {
  const file = formData.get("file");
  if (!(file instanceof File) || file.size <= 0) {
    return null;
  }

  return file;
}

function readSectionFromFormData(formData: FormData) {
  const value = formData.get("section");
  if (typeof value !== "string") {
    return "media";
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : "media";
}

export async function uploadAdminMedia(
  supabase: SupabaseStorageClient,
  file: File,
  section: string,
) {
  const uploadError = getAdminMediaUploadError(file);
  if (uploadError) {
    throw new Error(uploadError);
  }

  await ensureAdminMediaBucket(supabase);

  const storagePath = buildAdminImagePath(section, file.name);

  const { error } = await supabase.storage.from(ADMIN_MEDIA_BUCKET).upload(storagePath, file, {
    contentType: file.type || "application/octet-stream",
    upsert: false,
  });

  if (error) {
    throw new Error(error.message);
  }

  const { data } = supabase.storage.from(ADMIN_MEDIA_BUCKET).getPublicUrl(storagePath);

  return {
    storagePath,
    publicUrl: data.publicUrl,
  };
}

export async function uploadAdminMediaAction(
  _previousState: AdminMediaUploadState,
  formData: FormData,
): Promise<AdminMediaUploadState> {
  const supabase = getSupabaseAdminServerClient();
  if (!supabase) {
    return {
      status: "error",
      error: "Supabase admin client is not configured.",
    };
  }

  const file = readFileFromFormData(formData);
  if (!file) {
    return {
      status: "error",
      error: "Select an image file before uploading.",
    };
  }

  try {
    const section = readSectionFromFormData(formData);
    const result = await uploadAdminMedia(supabase, file, section);

    return {
      status: "success",
      fileName: file.name,
      storagePath: result.storagePath,
      publicUrl: result.publicUrl,
      targetLinks: buildAdminMediaTargetLinks(result.publicUrl),
    };
  } catch (error) {
    return {
      status: "error",
      error: error instanceof Error ? error.message : "Upload failed.",
    };
  }
}
