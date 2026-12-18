"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { institutionConfig } from "@/config/institution";

export function WhatsAppEnquiryForm() {
  const [parentName, setParentName] = useState("");
  const [classSeeking, setClassSeeking] = useState("Class I");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = parentName.trim();
    if (!trimmedName) {
      setError("Please enter the Parent or Guardian Name.");
      return;
    }
    setError("");
    const text = [
      `Admission Enquiry — ${institutionConfig.identity.name}`,
      `Parent/Guardian: ${trimmedName}`,
      `Class Seeking Admission: ${classSeeking}`,
      message.trim() ? `Message: ${message.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const url = `https://wa.me/${institutionConfig.contact.whatsappPrimary}?text=${encodeURIComponent(
      text
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {error && (
        <p role="alert" className="text-sm text-red-700 bg-red-50 border border-red-200 rounded p-3">
          {error}
        </p>
      )}

      <div>
        <label htmlFor="parent-name" className="block text-sm font-semibold text-navy-900 mb-1.5">
          Parent / Guardian Name <span className="text-saffron-600">*</span>
        </label>
        <input
          id="parent-name"
          type="text"
          required
          value={parentName}
          onChange={(e) => setParentName(e.target.value)}
          placeholder="Enter full name"
          className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gold-500"
        />
      </div>

      <div>
        <label htmlFor="class-seeking" className="block text-sm font-semibold text-navy-900 mb-1.5">
          Class Seeking Admission
        </label>
        <select
          id="class-seeking"
          value={classSeeking}
          onChange={(e) => setClassSeeking(e.target.value)}
          className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gold-500"
        >
          {[
            "Class I",
            "Class II",
            "Class III",
            "Class IV",
            "Class V",
            "Class VI",
            "Class VII",
            "Class VIII",
            "Class IX",
            "Class X",
          ].map((cls) => (
            <option key={cls} value={cls}>
              {cls}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="enquiry-message" className="block text-sm font-semibold text-navy-900 mb-1.5">
          Message (Optional)
        </label>
        <textarea
          id="enquiry-message"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Any specific questions regarding admissions..."
          className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gold-500"
        />
      </div>

      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2 bg-saffron-600 hover:bg-saffron-500 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
      >
        <MessageCircle className="w-4 h-4" aria-hidden="true" />
        <span>Continue to WhatsApp</span>
      </button>
      <p className="text-xs text-slate-500 text-center">
        Opens WhatsApp with your prefilled enquiry. No data is stored on this website.
      </p>
    </form>
  );
}
