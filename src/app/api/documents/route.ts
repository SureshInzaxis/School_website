import fs from "fs/promises";
import path from "path";
import { NextRequest, NextResponse } from "next/server";
import {
  ALLOWED_EXTENSIONS,
  MAX_FILE_SIZE_BYTES,
  UPLOAD_DIR,
  readSiteData,
  writeSiteData,
  sanitizeFileName,
  resolveUniqueFileName,
  safeDeleteUploadedFile,
} from "@/lib/serverStorage";

export async function GET() {
  const data = await readSiteData();
  return NextResponse.json({ documents: data.documents });
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const title = String(formData.get("title") ?? "").trim();
    const file = formData.get("file");

    if (!title) {
      return NextResponse.json({ error: "Document title is required." }, { status: 400 });
    }
    if (!(file instanceof File)) {
      return NextResponse.json({ error: "A valid file is required." }, { status: 400 });
    }
    if (file.size === 0) {
      return NextResponse.json({ error: "Uploaded file is empty." }, { status: 400 });
    }
    if (file.size > MAX_FILE_SIZE_BYTES) {
      return NextResponse.json(
        { error: "File size exceeds the 15 MB limit." },
        { status: 400 }
      );
    }

    const { safeName, ext } = sanitizeFileName(file.name);
    if (!ALLOWED_EXTENSIONS.has(ext)) {
      return NextResponse.json(
        { error: `Unsupported file type (.${ext || "unknown"}). Allowed: PDF, DOC, DOCX, TXT, PNG, JPG.` },
        { status: 400 }
      );
    }

    const uniqueName = await resolveUniqueFileName(safeName);
    const buffer = Buffer.from(await file.arrayBuffer());
    await fs.writeFile(path.join(UPLOAD_DIR, uniqueName), buffer);

    const data = await readSiteData();
    const newDoc = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      title,
      fileName: uniqueName,
      fileType: file.type || ext,
      fileSize: file.size,
      fileUrl: `/uploads/mandatory-disclosure/${uniqueName}`,
      active: true,
      createdAt: new Date().toISOString(),
    };

    data.documents.push(newDoc);
    await writeSiteData(data);

    return NextResponse.json({ documents: data.documents }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to upload document." }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const contentType = request.headers.get("content-type") ?? "";
    const data = await readSiteData();

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      const id = String(formData.get("id") ?? "");
      const title = String(formData.get("title") ?? "").trim();
      const file = formData.get("file");

      const existing = data.documents.find((d) => d.id === id);
      if (!existing) {
        return NextResponse.json({ error: "Document not found." }, { status: 404 });
      }

      let updatedFileName = existing.fileName;
      let updatedFileType = existing.fileType;
      let updatedFileSize = existing.fileSize;
      let updatedFileUrl = existing.fileUrl;

      if (file instanceof File && file.size > 0) {
        if (file.size > MAX_FILE_SIZE_BYTES) {
          return NextResponse.json(
            { error: "File size exceeds the 15 MB limit." },
            { status: 400 }
          );
        }
        const { safeName, ext } = sanitizeFileName(file.name);
        if (!ALLOWED_EXTENSIONS.has(ext)) {
          return NextResponse.json(
            { error: `Unsupported file type (.${ext || "unknown"}).` },
            { status: 400 }
          );
        }
        const uniqueName = await resolveUniqueFileName(safeName);
        const buffer = Buffer.from(await file.arrayBuffer());
        await fs.writeFile(path.join(UPLOAD_DIR, uniqueName), buffer);
        await safeDeleteUploadedFile(existing.fileName);

        updatedFileName = uniqueName;
        updatedFileType = file.type || ext;
        updatedFileSize = file.size;
        updatedFileUrl = `/uploads/mandatory-disclosure/${uniqueName}`;
      }

      data.documents = data.documents.map((doc) =>
        doc.id === id
          ? {
              ...doc,
              title: title || doc.title,
              fileName: updatedFileName,
              fileType: updatedFileType,
              fileSize: updatedFileSize,
              fileUrl: updatedFileUrl,
            }
          : doc
      );

      await writeSiteData(data);
      return NextResponse.json({ documents: data.documents });
    }

    const body = await request.json();
    const id = typeof body.id === "string" ? body.id : "";
    if (!id) {
      return NextResponse.json({ error: "Document id is required." }, { status: 400 });
    }

    data.documents = data.documents.map((doc) => {
      if (doc.id !== id) return doc;
      return {
        ...doc,
        title: typeof body.title === "string" && body.title.trim() ? body.title.trim() : doc.title,
        active: typeof body.active === "boolean" ? body.active : doc.active,
      };
    });

    await writeSiteData(data);
    return NextResponse.json({ documents: data.documents });
  } catch {
    return NextResponse.json({ error: "Failed to update document." }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const id = request.nextUrl.searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "Document id is required." }, { status: 400 });
    }

    const data = await readSiteData();
    const target = data.documents.find((d) => d.id === id);
    if (target) {
      await safeDeleteUploadedFile(target.fileName);
    }

    data.documents = data.documents.filter((d) => d.id !== id);
    await writeSiteData(data);

    return NextResponse.json({ documents: data.documents });
  } catch {
    return NextResponse.json({ error: "Failed to delete document." }, { status: 500 });
  }
}
