"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Lock,
  LogOut,
  Megaphone,
  FileText,
  Plus,
  Pencil,
  Trash2,
  Check,
  X,
  Eye,
  EyeOff,
  Upload,
  ExternalLink,
  AlertCircle,
} from "lucide-react";
import { useSiteState } from "@/context/SiteStateContext";

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function AdminPage() {
  const {
    announcements,
    marqueeEnabled,
    setMarqueeEnabled,
    addAnnouncement,
    updateAnnouncement,
    toggleAnnouncement,
    deleteAnnouncement,
    documents,
    addDocument,
    updateDocument,
    toggleDocument,
    deleteDocument,
    isAdminAuthenticated,
    loginAdmin,
    logoutAdmin,
  } = useSiteState();

  // Login form state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  // Active dashboard tab
  const [activeTab, setActiveTab] = useState<"announcements" | "documents">("announcements");

  // Announcement form state
  const [newAnnouncement, setNewAnnouncement] = useState("");
  const [editingAnnId, setEditingAnnId] = useState<string | null>(null);
  const [editingAnnText, setEditingAnnText] = useState("");

  // Document form state
  const [docTitle, setDocTitle] = useState("");
  const [docFile, setDocFile] = useState<File | null>(null);
  const [docError, setDocError] = useState("");
  const [editingDocId, setEditingDocId] = useState<string | null>(null);
  const [editingDocTitle, setEditingDocTitle] = useState("");
  const [editingDocFile, setEditingDocFile] = useState<File | undefined>(undefined);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    const ok = loginAdmin(email, password);
    if (!ok) {
      setLoginError("Invalid admin username or password.");
    }
  };

  const handleAddAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAnnouncement.trim()) return;
    addAnnouncement(newAnnouncement);
    setNewAnnouncement("");
  };

  const handleSaveAnnouncement = (id: string) => {
    if (!editingAnnText.trim()) return;
    updateAnnouncement(id, editingAnnText);
    setEditingAnnId(null);
    setEditingAnnText("");
  };

  const handleAddDocument = async (e: React.FormEvent) => {
    e.preventDefault();
    setDocError("");
    if (!docTitle.trim()) {
      setDocError("Please enter a document title.");
      return;
    }
    if (!docFile) {
      setDocError("Please select a file to upload.");
      return;
    }
    const result = await addDocument(docTitle, docFile);
    if (!result.ok) {
      setDocError(result.error ?? "Failed to upload document.");
      return;
    }
    setDocTitle("");
    setDocFile(null);
    const input = document.getElementById("doc-file-input") as HTMLInputElement | null;
    if (input) input.value = "";
  };

  const handleSaveDocument = async (id: string) => {
    if (!editingDocTitle.trim()) return;
    const result = await updateDocument(id, editingDocTitle, editingDocFile);
    if (!result.ok) {
      setDocError(result.error ?? "Failed to update document.");
      return;
    }
    setEditingDocId(null);
    setEditingDocTitle("");
    setEditingDocFile(undefined);
  };

  if (!isAdminAuthenticated) {
    return (
      <section className="py-16 sm:py-24 bg-ivory-50 min-h-[70vh] flex items-center justify-center px-4">
        <div className="w-full max-w-md bg-white border border-slate-200 rounded-2xl shadow-sm p-8">
          <div className="flex flex-col items-center text-center mb-6">
            <div className="w-12 h-12 rounded-full bg-navy-900 text-gold-400 flex items-center justify-center mb-3">
              <Lock className="w-6 h-6" />
            </div>
            <h1 className="font-serif text-2xl font-bold text-navy-900">Admin Portal</h1>
            <p className="text-sm text-slate-500 mt-1">
              Sign in to manage announcements and mandatory disclosure documents.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="admin-email" className="block text-sm font-semibold text-navy-900 mb-1">
                Admin Username
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@Basaveshwara.com"
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-gold-500"
              />
            </div>

            <div>
              <label htmlFor="admin-password" className="block text-sm font-semibold text-navy-900 mb-1">
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-gold-500"
              />
            </div>

            {loginError && (
              <div className="flex items-center gap-2 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-lg bg-navy-900 hover:bg-navy-800 text-white font-semibold text-sm transition-colors cursor-pointer"
            >
              Sign In
            </button>
          </form>
        </div>
      </section>
    );
  }

  return (
    <section className="py-10 sm:py-14 bg-ivory-50 min-h-[75vh]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Bar */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 shadow-sm">
          <div>
            <h1 className="font-serif text-2xl font-bold text-navy-900">School Admin Dashboard</h1>
            <p className="text-sm text-slate-500">
              Changes made here update the public website immediately in the current session.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-navy-900 hover:bg-ivory-50"
            >
              <span>View Home</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/mandatory-disclosure/"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-navy-900 hover:bg-ivory-50"
            >
              <span>View Disclosure</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
            <button
              type="button"
              onClick={logoutAdmin}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-2 border-b border-slate-200">
          <button
            type="button"
            onClick={() => setActiveTab("announcements")}
            className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
              activeTab === "announcements"
                ? "border-saffron-600 text-navy-900"
                : "border-transparent text-slate-500 hover:text-navy-900"
            }`}
          >
            <Megaphone className="w-4 h-4" />
            <span>Marquee Announcements ({announcements.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("documents")}
            className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
              activeTab === "documents"
                ? "border-saffron-600 text-navy-900"
                : "border-transparent text-slate-500 hover:text-navy-900"
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Mandatory Disclosure Docs ({documents.length})</span>
          </button>
        </div>

        {/* Tab 1: Announcements */}
        {activeTab === "announcements" && (
          <div className="space-y-6">
            {/* Global Marquee Toggle */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 flex items-center justify-between gap-4 shadow-sm">
              <div>
                <h2 className="font-semibold text-navy-900">Public Marquee Announcement Bar</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Enable or disable the scrolling announcement bar across the public website.
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={marqueeEnabled}
                onClick={() => setMarqueeEnabled(!marqueeEnabled)}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                  marqueeEnabled ? "bg-saffron-600" : "bg-slate-300"
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow transition ${
                    marqueeEnabled ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
            </div>

            {/* Add Announcement Form */}
            <form
              onSubmit={handleAddAnnouncement}
              className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-3"
            >
              <label htmlFor="new-announcement" className="block text-sm font-semibold text-navy-900">
                Add New Announcement
              </label>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  id="new-announcement"
                  type="text"
                  value={newAnnouncement}
                  onChange={(e) => setNewAnnouncement(e.target.value)}
                  placeholder="e.g., Admissions open for Academic Year 2026–27 (Classes I to X)"
                  className="flex-1 px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-lg bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold transition-colors cursor-pointer shrink-0"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Announcement</span>
                </button>
              </div>
            </form>

            {/* Announcements List */}
            <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
              <div className="px-5 py-3.5 border-b border-slate-200 bg-slate-50">
                <h3 className="text-sm font-semibold text-navy-900">Announcement Messages</h3>
              </div>
              {announcements.length === 0 ? (
                <div className="p-8 text-center text-sm text-slate-500">
                  No announcements added yet. Add one above to display it on the public website.
                </div>
              ) : (
                <ul className="divide-y divide-slate-200">
                  {announcements.map((item) => (
                    <li key={item.id} className="p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      {editingAnnId === item.id ? (
                        <div className="flex-1 flex items-center gap-2">
                          <input
                            type="text"
                            value={editingAnnText}
                            onChange={(e) => setEditingAnnText(e.target.value)}
                            className="flex-1 px-3 py-1.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500"
                          />
                          <button
                            type="button"
                            onClick={() => handleSaveAnnouncement(item.id)}
                            aria-label="Save announcement"
                            className="p-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 cursor-pointer"
                          >
                            <Check className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingAnnId(null)}
                            aria-label="Cancel editing"
                            className="p-2 rounded-lg bg-slate-200 text-slate-700 hover:bg-slate-300 cursor-pointer"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <>
                          <div className="flex items-start gap-3 flex-1 min-w-0">
                            <span
                              className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${
                                item.active ? "bg-emerald-500" : "bg-slate-300"
                              }`}
                            />
                            <p
                              className={`text-sm break-words ${
                                item.active ? "text-slate-800 font-medium" : "text-slate-400 line-through"
                              }`}
                            >
                              {item.text}
                            </p>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => toggleAnnouncement(item.id)}
                              title={item.active ? "Disable" : "Enable"}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                            >
                              {item.active ? <Eye className="w-3.5 h-3.5 text-emerald-600" /> : <EyeOff className="w-3.5 h-3.5 text-slate-400" />}
                              <span>{item.active ? "Active" : "Hidden"}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setEditingAnnId(item.id);
                                setEditingAnnText(item.text);
                              }}
                              aria-label="Edit announcement"
                              className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteAnnouncement(item.id)}
                              aria-label="Delete announcement"
                              className="p-2 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}

        {/* Tab 2: Mandatory Disclosure Documents */}
        {activeTab === "documents" && (
          <div className="space-y-6">
            {/* Upload Document Form */}
            <form
              onSubmit={handleAddDocument}
              className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4"
            >
              <h2 className="text-sm font-semibold text-navy-900">Upload Mandatory Disclosure Document</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="doc-title-input" className="block text-xs font-semibold text-slate-700 mb-1">
                    Document Title / Name
                  </label>
                  <input
                    id="doc-title-input"
                    type="text"
                    value={docTitle}
                    onChange={(e) => setDocTitle(e.target.value)}
                    placeholder="e.g., Affiliation Certificate"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500"
                  />
                </div>
                <div>
                  <label htmlFor="doc-file-input" className="block text-xs font-semibold text-slate-700 mb-1">
                    Select File (PDF, DOCX, DOC, TXT, PNG, JPG)
                  </label>
                  <input
                    id="doc-file-input"
                    type="file"
                    accept=".pdf,.doc,.docx,.txt,.xls,.xlsx,.png,.jpg,.jpeg"
                    onChange={(e) => setDocFile(e.target.files?.[0] ?? null)}
                    className="w-full text-sm text-slate-600 file:mr-3 file:py-2 file:px-3.5 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-ivory-100 file:text-navy-900 hover:file:bg-gold-100 cursor-pointer"
                  />
                </div>
              </div>

              {docError && (
                <p className="text-xs text-red-600 font-medium">{docError}</p>
              )}

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <Upload className="w-4 h-4" />
                <span>Add Document</span>
              </button>
            </form>

            {/* Documents List */}
            <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
              <div className="px-5 py-3.5 border-b border-slate-200 bg-slate-50">
                <h3 className="text-sm font-semibold text-navy-900">Uploaded Documents</h3>
              </div>
              {documents.length === 0 ? (
                <div className="p-8 text-center text-sm text-slate-500">
                  No documents uploaded yet.
                </div>
              ) : (
                <ul className="divide-y divide-slate-200">
                  {documents.map((doc) => (
                    <li key={doc.id} className="p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      {editingDocId === doc.id ? (
                        <div className="flex-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                          <input
                            type="text"
                            value={editingDocTitle}
                            onChange={(e) => setEditingDocTitle(e.target.value)}
                            className="flex-1 px-3 py-1.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500"
                          />
                          <input
                            type="file"
                            accept=".pdf,.doc,.docx,.xls,.xlsx,.png,.jpg,.jpeg"
                            onChange={(e) => setEditingDocFile(e.target.files?.[0])}
                            className="text-xs text-slate-600"
                          />
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleSaveDocument(doc.id)}
                              aria-label="Save document"
                              className="p-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 cursor-pointer"
                            >
                              <Check className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setEditingDocId(null);
                                setEditingDocFile(undefined);
                              }}
                              aria-label="Cancel editing"
                              className="p-2 rounded-lg bg-slate-200 text-slate-700 hover:bg-slate-300 cursor-pointer"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <span
                                className={`w-2 h-2 rounded-full shrink-0 ${
                                  doc.active ? "bg-emerald-500" : "bg-slate-300"
                                }`}
                              />
                              <p className="text-sm font-semibold text-navy-900 truncate">
                                {doc.title}
                              </p>
                            </div>
                            <p className="text-xs text-slate-500 mt-0.5 pl-4">
                              {doc.fileName} • {formatFileSize(doc.fileSize)}
                            </p>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => toggleDocument(doc.id)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                            >
                              {doc.active ? <Eye className="w-3.5 h-3.5 text-emerald-600" /> : <EyeOff className="w-3.5 h-3.5 text-slate-400" />}
                              <span>{doc.active ? "Active" : "Hidden"}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setEditingDocId(doc.id);
                                setEditingDocTitle(doc.title);
                                setEditingDocFile(undefined);
                              }}
                              aria-label="Edit document"
                              className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteDocument(doc.id)}
                              aria-label="Delete document"
                              className="p-2 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
