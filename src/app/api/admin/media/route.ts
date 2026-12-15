import { NextResponse } from "next/server";
import { logAdminActivity, requireAdminApi } from "@/lib/supabase/admin-api";

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/svg+xml",
]);

const MAX_BYTES = 5 * 1024 * 1024; // 5 MB

export async function GET() {
  const ctx = await requireAdminApi();
  if (!ctx.ok) return ctx.response;

  const { data, error } = await ctx.client.storage.from("media").list("uploads", {
    limit: 100,
    sortBy: { column: "created_at", order: "desc" },
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const files = (data || [])
    .filter((f) => f.name !== ".emptyFolderPlaceholder")
    .map((file) => {
      const path = `uploads/${file.name}`;
      const { data: urlData } = ctx.client.storage
        .from("media")
        .getPublicUrl(path);
      return {
        name: file.name,
        path,
        publicUrl: urlData.publicUrl,
        size: file.metadata?.size || 0,
        createdAt: file.created_at,
      };
    });

  return NextResponse.json({ files });
}

export async function POST(request: Request) {
  const ctx = await requireAdminApi();
  if (!ctx.ok) return ctx.response;

  const formData = await request.formData().catch(() => null);
  const file = formData?.get("file");

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "No file uploaded." }, { status: 400 });
  }

  if (!ALLOWED_MIME_TYPES.has(file.type)) {
    return NextResponse.json(
      { error: "Unsupported file type. Allowed: JPEG, PNG, WebP, SVG." },
      { status: 400 }
    );
  }

  if (file.size > MAX_BYTES) {
    return NextResponse.json(
      { error: "File exceeds the 5 MB upload limit." },
      { status: 400 }
    );
  }

  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-").toLowerCase();
  const objectPath = `uploads/${Date.now()}-${safeName}`;
  const buffer = Buffer.from(await file.arrayBuffer());

  const { error: uploadError } = await ctx.client.storage
    .from("media")
    .upload(objectPath, buffer, {
      contentType: file.type,
      upsert: false,
    });

  if (uploadError) {
    return NextResponse.json({ error: uploadError.message }, { status: 500 });
  }

  const { data: urlData } = ctx.client.storage
    .from("media")
    .getPublicUrl(objectPath);

  await logAdminActivity(
    ctx.client,
    ctx.userId,
    ctx.email,
    "media_uploaded",
    "media",
    objectPath,
    { size: file.size, type: file.type }
  );

  return NextResponse.json(
    {
      file: {
        name: objectPath.replace("uploads/", ""),
        path: objectPath,
        publicUrl: urlData.publicUrl,
        size: file.size,
      },
    },
    { status: 201 }
  );
}

export async function DELETE(request: Request) {
  const ctx = await requireAdminApi();
  if (!ctx.ok) return ctx.response;

  const { searchParams } = new URL(request.url);
  const path = searchParams.get("path")?.trim() || "";

  if (!path.startsWith("uploads/")) {
    return NextResponse.json({ error: "Invalid file path." }, { status: 400 });
  }

  const { error } = await ctx.client.storage.from("media").remove([path]);
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  await logAdminActivity(
    ctx.client,
    ctx.userId,
    ctx.email,
    "media_deleted",
    "media",
    path
  );

  return NextResponse.json({ success: true });
}
