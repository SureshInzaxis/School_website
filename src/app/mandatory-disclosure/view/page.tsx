"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, FileText, AlertCircle, Loader2 } from "lucide-react";
import { useSiteState } from "@/context/SiteStateContext";

type ViewerState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "pdf"; url: string }
  | { status: "image"; url: string }
  | { status: "text"; content: string }
  | { status: "html"; html: string }
  | { status: "unsupported"; message: string };

function DocumentViewerContent() {
  const searchParams = useSearchParams();
  const docId = searchParams.get("id");
  const { documents } = useSiteState();

  const docMeta = documents.find((d) => d.id === docId);
  const [viewer, setViewer] = useState<ViewerState>({ status: "loading" });

  useEffect(() => {
    let active = true;

    async function loadDocument() {
      if (!docId) {
        setViewer({ status: "error", message: "No document ID was provided." });
        return;
      }

      if (!docMeta) {
        setViewer({ status: "loading" });
        return;
      }

      setViewer({ status: "loading" });

      try {
        const ext = docMeta.fileName.split(".").pop()?.toLowerCase() ?? "";
        const mime = (docMeta.fileType || "").toLowerCase();
        const fileUrl = docMeta.fileUrl;

        if (ext === "pdf" || mime.includes("pdf")) {
          setViewer({ status: "pdf", url: fileUrl });
          return;
        }

        if (["png", "jpg", "jpeg", "webp", "gif"].includes(ext) || mime.startsWith("image/")) {
          setViewer({ status: "image", url: fileUrl });
          return;
        }

        if (ext === "txt" || mime.startsWith("text/plain")) {
          const res = await fetch(fileUrl);
          if (!res.ok) throw new Error("Failed to fetch text file.");
          const text = await res.text();
          if (!active) return;
          setViewer({ status: "text", content: text });
          return;
        }

        if (
          ext === "docx" ||
          mime.includes("officedocument.wordprocessingml.document")
        ) {
          const res = await fetch(fileUrl);
          if (!res.ok) throw new Error("Failed to fetch DOCX file.");
          const arrayBuffer = await res.arrayBuffer();
          const mammoth = await import("mammoth");
          const result = await mammoth.convertToHtml({ arrayBuffer });
          if (!active) return;
          setViewer({ status: "html", html: result.value });
          return;
        }

        if (ext === "doc" || mime === "application/msword") {
          setViewer({
            status: "unsupported",
            message:
              "Legacy .doc binary format cannot be rendered directly in the browser. Please convert the file to .docx or .pdf and re-upload it.",
          });
          return;
        }

        setViewer({
          status: "unsupported",
          message: `Preview is not supported for this file format (${ext || mime || "unknown"}). Supported formats: PDF, DOCX, JPG, PNG, and TXT.`,
        });
      } catch {
        if (!active) return;
        setViewer({
          status: "error",
          message: "An error occurred while loading the document for preview.",
        });
      }
    }

    void loadDocument();

    return () => {
      active = false;
    };
  }, [docId, docMeta]);

  return (
    <section className="py-8 sm:py-12 bg-ivory-50 min-h-[75vh]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Header Bar */}
        <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-10 h-10 rounded-lg bg-navy-900 text-gold-400 flex items-center justify-center shrink-0">
              <FileText className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h1 className="font-serif text-lg sm:text-xl font-bold text-navy-900 truncate">
                {docMeta?.title ?? "Document Preview"}
              </h1>
              {docMeta?.fileName && (
                <p className="text-xs text-slate-500 truncate mt-0.5">{docMeta.fileName}</p>
              )}
            </div>
          </div>

          <Link
            href="/mandatory-disclosure/"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-navy-900 hover:bg-ivory-50 shrink-0 self-start sm:self-auto"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Mandatory Disclosure</span>
          </Link>
        </div>

        {/* Viewer Body */}
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-4 sm:p-6">
          {viewer.status === "loading" && (
            <div className="py-20 flex flex-col items-center justify-center text-slate-500 gap-3">
              <Loader2 className="w-7 h-7 animate-spin text-navy-900" />
              <p className="text-sm font-medium">Loading document preview...</p>
            </div>
          )}

          {(viewer.status === "error" || viewer.status === "unsupported") && (
            <div className="py-16 px-4 text-center max-w-lg mx-auto space-y-3">
              <div className="w-12 h-12 rounded-full bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center mx-auto">
                <AlertCircle className="w-6 h-6" aria-hidden="true" />
              </div>
              <h2 className="text-base font-semibold text-navy-900">
                {viewer.status === "unsupported" ? "Unsupported Format" : "Document Unavailable"}
              </h2>
              <p className="text-sm text-slate-600">{viewer.message}</p>
            </div>
          )}

          {viewer.status === "pdf" && (
            <iframe
              src={viewer.url}
              title={docMeta?.title ?? "PDF Document"}
              className="w-full h-[80vh] rounded-lg border border-slate-200 bg-slate-50"
            />
          )}

          {viewer.status === "image" && (
            <div className="flex justify-center bg-slate-50 rounded-lg p-4 border border-slate-200">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={viewer.url}
                alt={docMeta?.title ?? "Uploaded document"}
                className="max-w-full max-h-[80vh] object-contain rounded"
              />
            </div>
          )}

          {viewer.status === "text" && (
            <pre className="whitespace-pre-wrap break-words font-mono text-sm text-slate-800 bg-slate-50 p-5 rounded-lg border border-slate-200 max-h-[80vh] overflow-auto">
              {viewer.content}
            </pre>
          )}

          {viewer.status === "html" && (
            <div
              className="prose prose-slate max-w-none p-4 sm:p-6 bg-white rounded-lg border border-slate-100 leading-relaxed text-slate-800 [&_h1]:font-serif [&_h1]:text-2xl [&_h1]:font-bold [&_h1]:text-navy-900 [&_h1]:mb-3 [&_h2]:font-serif [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-navy-900 [&_h2]:mt-5 [&_h2]:mb-2 [&_p]:mb-3 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-3 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-3 [&_table]:w-full [&_table]:border-collapse [&_td]:border [&_td]:border-slate-300 [&_td]:p-2 [&_th]:border [&_th]:border-slate-300 [&_th]:p-2 [&_th]:bg-slate-100"
              dangerouslySetInnerHTML={{ __html: viewer.html }}
            />
          )}
        </div>
      </div>
    </section>
  );
}

export default function MandatoryDisclosureViewPage() {
  return (
    <Suspense
      fallback={
        <div className="py-24 flex items-center justify-center text-slate-500 text-sm">
          Loading viewer...
        </div>
      }
    >
      <DocumentViewerContent />
    </Suspense>
  );
}
