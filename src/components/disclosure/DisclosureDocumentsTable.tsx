"use client";

import React from "react";
import {
  FileText,
  FileSpreadsheet,
  FileImage,
  File,
  Eye,
  FolderOpen,
} from "lucide-react";
import { useSiteState, DisclosureDocument } from "@/context/SiteStateContext";

function getFileIcon(doc: DisclosureDocument) {
  const ext = doc.fileName.split(".").pop()?.toLowerCase() ?? "";
  const type = doc.fileType.toLowerCase();

  if (ext === "pdf" || type.includes("pdf")) {
    return <FileText className="w-5 h-5 text-red-600 shrink-0" aria-hidden="true" />;
  }
  if (["xls", "xlsx", "csv"].includes(ext) || type.includes("sheet") || type.includes("excel")) {
    return <FileSpreadsheet className="w-5 h-5 text-emerald-600 shrink-0" aria-hidden="true" />;
  }
  if (["png", "jpg", "jpeg", "webp", "gif"].includes(ext) || type.includes("image")) {
    return <FileImage className="w-5 h-5 text-purple-600 shrink-0" aria-hidden="true" />;
  }
  if (["doc", "docx"].includes(ext) || type.includes("word")) {
    return <FileText className="w-5 h-5 text-blue-600 shrink-0" aria-hidden="true" />;
  }
  return <File className="w-5 h-5 text-slate-500 shrink-0" aria-hidden="true" />;
}

export function DisclosureDocumentsTable() {
  const { documents } = useSiteState();
  const activeDocs = documents.filter((doc) => doc.active);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-serif text-2xl font-bold text-navy-900">
            Uploaded Disclosure Documents
          </h2>
          <p className="text-sm text-slate-500 mt-0.5">
            Official CBSE Mandatory Public Disclosure records and certificates.
          </p>
        </div>
      </div>

      {activeDocs.length === 0 ? (
        <div className="bg-ivory-50 border border-dashed border-slate-300 rounded-xl p-10 text-center">
          <div className="w-12 h-12 rounded-full bg-white border border-slate-200 flex items-center justify-center mx-auto mb-3 text-slate-400">
            <FolderOpen className="w-6 h-6" aria-hidden="true" />
          </div>
          <h3 className="text-base font-semibold text-navy-900">No Documents Uploaded Yet</h3>
          <p className="text-sm text-slate-500 mt-1 max-w-md mx-auto">
            Mandatory disclosure documents will appear here once uploaded and enabled by the school
            administrator.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto border border-slate-200 rounded-xl shadow-sm bg-white">
          <table className="w-full text-left border-collapse min-w-[540px]">
            <thead>
              <tr className="bg-navy-900 text-white text-sm">
                <th className="py-3.5 px-4 sm:px-5 font-semibold w-20">S.No</th>
                <th className="py-3.5 px-4 sm:px-5 font-semibold">Document Name</th>
                <th className="py-3.5 px-4 sm:px-5 font-semibold text-right sm:text-left w-56">
                  Document
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm text-slate-700">
              {activeDocs.map((doc, index) => (
                <tr key={doc.id} className="hover:bg-ivory-50 transition-colors">
                  <td className="py-3.5 px-4 sm:px-5 font-semibold text-navy-900">
                    {index + 1}
                  </td>
                  <td className="py-3.5 px-4 sm:px-5">
                    <div className="flex items-center gap-3">
                      {getFileIcon(doc)}
                      <div className="min-w-0">
                        <p className="font-semibold text-navy-900">{doc.title}</p>
                        <p className="text-xs text-slate-500 truncate">{doc.fileName}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 sm:px-5">
                    <div className="flex items-center justify-end sm:justify-start">
                      <a
                        href={`/mandatory-disclosure/view/?id=${encodeURIComponent(doc.id)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-navy-900 hover:bg-navy-800 text-white text-xs font-semibold transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>View</span>
                      </a>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
