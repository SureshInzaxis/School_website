"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";

export interface AnnouncementItem {
  id: string;
  text: string;
  active: boolean;
  createdAt: string;
}

export interface DisclosureDocument {
  id: string;
  title: string;
  fileName: string;
  fileType: string;
  fileSize: number;
  fileUrl: string;
  active: boolean;
  createdAt: string;
}

interface SiteStateContextValue {
  // Announcements & Marquee
  announcements: AnnouncementItem[];
  marqueeEnabled: boolean;
  setMarqueeEnabled: (enabled: boolean) => Promise<void>;
  addAnnouncement: (text: string) => Promise<void>;
  updateAnnouncement: (id: string, text: string) => Promise<void>;
  toggleAnnouncement: (id: string) => Promise<void>;
  deleteAnnouncement: (id: string) => Promise<void>;

  // Mandatory Disclosure Documents
  documents: DisclosureDocument[];
  addDocument: (title: string, file: File) => Promise<{ ok: boolean; error?: string }>;
  updateDocument: (
    id: string,
    title: string,
    file?: File
  ) => Promise<{ ok: boolean; error?: string }>;
  toggleDocument: (id: string) => Promise<void>;
  deleteDocument: (id: string) => Promise<void>;

  // Admin Auth
  isAdminAuthenticated: boolean;
  loginAdmin: (email: string, password: string) => boolean;
  logoutAdmin: () => void;
}

const SiteStateContext = createContext<SiteStateContextValue | null>(null);

const ADMIN_AUTH_KEY = "bps_admin_auth_v1";
const ADMIN_EMAIL = "admin@Basaveshwara.com";
const ADMIN_PASS = "Basaveshwara@2013";

export function SiteStateProvider({ children }: { children: React.ReactNode }) {
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>([]);
  const [marqueeEnabled, setMarqueeEnabledState] = useState<boolean>(true);
  const [documents, setDocuments] = useState<DisclosureDocument[]>([]);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(false);

  // Load initial data from server APIs
  useEffect(() => {
    let active = true;

    async function loadInitial() {
      try {
        const [annRes, docRes] = await Promise.all([
          fetch("/api/announcements/", { cache: "no-store" }),
          fetch("/api/documents/", { cache: "no-store" }),
        ]);

        if (active && annRes.ok) {
          const annData = await annRes.json();
          setAnnouncements(annData.announcements ?? []);
          setMarqueeEnabledState(annData.marqueeEnabled ?? true);
        }

        if (active && docRes.ok) {
          const docData = await docRes.json();
          setDocuments(docData.documents ?? []);
        }
      } catch {
        // Ignore network errors on initial load
      }
    }

    void loadInitial();

    try {
      if (sessionStorage.getItem(ADMIN_AUTH_KEY) === "true") {
        setIsAdminAuthenticated(true);
      }
    } catch {
      // Ignore
    }

    return () => {
      active = false;
    };
  }, []);

  const setMarqueeEnabled = useCallback(async (enabled: boolean) => {
    setMarqueeEnabledState(enabled);
    const res = await fetch("/api/announcements/", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ marqueeEnabled: enabled }),
    });
    if (res.ok) {
      const data = await res.json();
      setMarqueeEnabledState(data.marqueeEnabled);
      setAnnouncements(data.announcements);
    }
  }, []);

  const addAnnouncement = useCallback(async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const res = await fetch("/api/announcements/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: trimmed }),
    });
    if (res.ok) {
      const data = await res.json();
      setAnnouncements(data.announcements);
    }
  }, []);

  const updateAnnouncement = useCallback(async (id: string, text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const res = await fetch("/api/announcements/", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, text: trimmed }),
    });
    if (res.ok) {
      const data = await res.json();
      setAnnouncements(data.announcements);
    }
  }, []);

  const toggleAnnouncement = useCallback(
    async (id: string) => {
      const target = announcements.find((a) => a.id === id);
      if (!target) return;
      const res = await fetch("/api/announcements/", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, active: !target.active }),
      });
      if (res.ok) {
        const data = await res.json();
        setAnnouncements(data.announcements);
      }
    },
    [announcements]
  );

  const deleteAnnouncement = useCallback(async (id: string) => {
    setAnnouncements((prev) => prev.filter((item) => item.id !== id));
    const res = await fetch(`/api/announcements/?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
      cache: "no-store",
    });
    if (res.ok) {
      const data = await res.json();
      setAnnouncements(data.announcements);
    }
  }, []);

  const addDocument = useCallback(async (title: string, file: File) => {
    const formData = new FormData();
    formData.append("title", title.trim());
    formData.append("file", file);

    const res = await fetch("/api/documents/", {
      method: "POST",
      body: formData,
    });
    const data = await res.json();
    if (!res.ok) {
      return { ok: false, error: data.error || "Failed to upload document." };
    }
    setDocuments(data.documents);
    return { ok: true };
  }, []);

  const updateDocument = useCallback(async (id: string, title: string, file?: File) => {
    if (file) {
      const formData = new FormData();
      formData.append("id", id);
      formData.append("title", title.trim());
      formData.append("file", file);

      const res = await fetch("/api/documents/", {
        method: "PATCH",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        return { ok: false, error: data.error || "Failed to update document." };
      }
      setDocuments(data.documents);
      return { ok: true };
    }

    const res = await fetch("/api/documents/", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, title: title.trim() }),
    });
    const data = await res.json();
    if (!res.ok) {
      return { ok: false, error: data.error || "Failed to update document." };
    }
    setDocuments(data.documents);
    return { ok: true };
  }, []);

  const toggleDocument = useCallback(
    async (id: string) => {
      const target = documents.find((d) => d.id === id);
      if (!target) return;
      const res = await fetch("/api/documents/", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, active: !target.active }),
      });
      if (res.ok) {
        const data = await res.json();
        setDocuments(data.documents);
      }
    },
    [documents]
  );

  const deleteDocument = useCallback(async (id: string) => {
    setDocuments((prev) => prev.filter((doc) => doc.id !== id));
    const res = await fetch(`/api/documents/?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
      cache: "no-store",
    });
    if (res.ok) {
      const data = await res.json();
      setDocuments(data.documents);
    }
  }, []);

  const loginAdmin = useCallback((email: string, password: string): boolean => {
    if (email.trim() === ADMIN_EMAIL && password === ADMIN_PASS) {
      setIsAdminAuthenticated(true);
      try {
        sessionStorage.setItem(ADMIN_AUTH_KEY, "true");
      } catch {
        // Ignore
      }
      return true;
    }
    return false;
  }, []);

  const logoutAdmin = useCallback(() => {
    setIsAdminAuthenticated(false);
    try {
      sessionStorage.removeItem(ADMIN_AUTH_KEY);
    } catch {
      // Ignore
    }
  }, []);

  return (
    <SiteStateContext.Provider
      value={{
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
      }}
    >
      {children}
    </SiteStateContext.Provider>
  );
}

export function useSiteState() {
  const ctx = useContext(SiteStateContext);
  if (!ctx) {
    throw new Error("useSiteState must be used within a SiteStateProvider");
  }
  return ctx;
}
