"use client";

import React from "react";
import { Megaphone } from "lucide-react";
import { useSiteState } from "@/context/SiteStateContext";

export function MarqueeBar() {
  const { announcements, marqueeEnabled } = useSiteState();

  const activeAnnouncements = announcements.filter((a) => a.active);

  if (!marqueeEnabled || activeAnnouncements.length === 0) {
    return null;
  }

  const renderTrack = (keyPrefix: string) => (
    <div className="flex items-center shrink-0" aria-hidden={keyPrefix === "dup"}>
      {activeAnnouncements.map((item) => (
        <span
          key={`${keyPrefix}-${item.id}`}
          className="inline-flex items-center gap-3 px-6 text-xs sm:text-sm font-medium tracking-wide text-ivory-50 whitespace-nowrap"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-gold-400 shrink-0" aria-hidden="true" />
          <span>{item.text}</span>
        </span>
      ))}
    </div>
  );

  return (
    <div
      role="region"
      aria-label="School Announcements"
      className="bg-navy-900 border-b border-gold-500/30 text-white overflow-hidden marquee-container"
    >
      <div className="max-w-full flex items-center">
        {/* Static Badge */}
        <div className="relative z-10 flex items-center gap-2 bg-saffron-600 text-white px-3 sm:px-4 py-2 text-xs font-bold uppercase tracking-wider shrink-0 shadow-sm">
          <Megaphone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span className="hidden sm:inline">Announcements</span>
        </div>

        {/* Continuous Right-to-Left Scrolling Track */}
        <div className="flex-1 overflow-hidden py-2">
          <div className="animate-marquee-rtl">
            {renderTrack("main")}
          </div>
        </div>
      </div>
    </div>
  );
}
