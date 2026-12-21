import fs from "fs/promises";
import path from "path";

export interface AnnouncementRecord {
  id: string;
  text: string;
  active: boolean;
  createdAt: string;
}

export interface DisclosureDocumentRecord {
  id: string;
  title: string;
  fileName: string;
  fileType: string;
  fileSize: number;
  fileUrl: string;
  active: boolean;
  createdAt: string;
}

export interface SiteData {
  marqueeEnabled: boolean;
  announcements: AnnouncementRecord[];
  documents: DisclosureDocumentRecord[];
}

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "site-data.json");
export const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads", "mandatory-disclosure");

const DEFAULT_DATA: SiteData = {
  marqueeEnabled: true,
  announcements: [],
  documents: [],
};

export const ALLOWED_EXTENSIONS = new Set([
  "pdf",
  "doc",
  "docx",
  "txt",
  "png",
  "jpg",
  "jpeg",
]);

export const MAX_FILE_SIZE_BYTES = 15 * 1024 * 1024; // 15 MB

export async function ensureDirs(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.mkdir(UPLOAD_DIR, { recursive: true });
}

export async function readSiteData(): Promise<SiteData> {
  await ensureDirs();
  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    const parsed = JSON.parse(raw) as Partial<SiteData>;
    return {
      marqueeEnabled: parsed.marqueeEnabled ?? true,
      announcements: Array.isArray(parsed.announcements) ? parsed.announcements : [],
      documents: Array.isArray(parsed.documents) ? parsed.documents : [],
    };
  } catch {
    return { ...DEFAULT_DATA };
  }
}

export async function writeSiteData(data: SiteData): Promise<void> {
  await ensureDirs();
  await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2), "utf-8");
}

export function sanitizeFileName(originalName: string): { safeName: string; ext: string } {
  const ext = path.extname(originalName).toLowerCase().replace(".", "");
  const base = path.basename(originalName, path.extname(originalName));
  const cleanedBase = base
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80) || "document";

  return {
    safeName: ext ? `${cleanedBase}.${ext}` : cleanedBase,
    ext,
  };
}

export async function resolveUniqueFileName(desiredName: string): Promise<string> {
  await ensureDirs();
  const ext = path.extname(desiredName);
  const base = path.basename(desiredName, ext);
  let candidate = desiredName;
  let counter = 1;

  while (true) {
    try {
      await fs.access(path.join(UPLOAD_DIR, candidate));
      candidate = `${base}-${Date.now()}-${counter}${ext}`;
      counter += 1;
    } catch {
      return candidate;
    }
  }
}

export async function safeDeleteUploadedFile(fileName: string): Promise<void> {
  if (!fileName) return;
  const resolved = path.resolve(UPLOAD_DIR, path.basename(fileName));
  if (!resolved.startsWith(path.resolve(UPLOAD_DIR) + path.sep)) {
    return;
  }
  try {
    await fs.unlink(resolved);
  } catch {
    // File may already be missing; ignore
  }
}
