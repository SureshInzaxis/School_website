"use client";

import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import type { StaffMember } from "@/types/institution";

interface FacultyDirectoryProps {
  staff: StaffMember[];
  categories: Array<StaffMember["category"]>;
}

function getInitials(name: string): string {
  const cleaned = name.replace(/^(Mr\.|Mrs\.|Ms\.|Dr\.|Shri)\s+/i, "").trim();
  const parts = cleaned.split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function FacultyDirectory({ staff, categories }: FacultyDirectoryProps) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return staff.filter((member) => {
      const matchesCat = selectedCategory === "All" || member.category === selectedCategory;
      const matchesQuery =
        !q ||
        member.name.toLowerCase().includes(q) ||
        member.designation.toLowerCase().includes(q) ||
        member.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [staff, query, selectedCategory]);

  return (
    <div className="space-y-8">
      {/* Search & Filter Controls */}
      <div className="bg-ivory-50 border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="relative max-w-md">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, designation, or department..."
            aria-label="Search faculty and staff"
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gold-500"
          />
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          <button
            type="button"
            onClick={() => setSelectedCategory("All")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
              selectedCategory === "All"
                ? "bg-navy-900 text-white"
                : "bg-white border border-slate-200 text-slate-700 hover:border-gold-500"
            }`}
          >
            All ({staff.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                selectedCategory === cat
                  ? "bg-navy-900 text-white"
                  : "bg-white border border-slate-200 text-slate-700 hover:border-gold-500"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <p className="text-sm text-slate-600">
        Showing <span className="font-semibold text-navy-900">{filtered.length}</span> of{" "}
        {staff.length} staff members
      </p>

      {/* Staff Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-12 bg-ivory-50 rounded-xl border border-slate-200 text-slate-600">
          No staff members matched your search criteria.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((member) => (
            <div
              key={member.id}
              className="bg-white border border-slate-200 rounded-xl p-5 flex items-center gap-4 shadow-sm hover:border-gold-500 transition-colors"
            >
              <div
                className="w-12 h-12 rounded-full bg-navy-900 text-gold-400 font-serif font-bold text-sm flex items-center justify-center shrink-0 border border-gold-500"
                aria-hidden="true"
              >
                {getInitials(member.name)}
              </div>
              <div className="min-w-0">
                <h2 className="font-serif text-base font-bold text-navy-900 truncate">
                  {member.name}
                </h2>
                <p className="text-sm text-slate-600 truncate">{member.designation}</p>
                <span className="inline-block mt-1.5 text-[11px] font-semibold uppercase tracking-wider bg-gold-100 text-navy-900 px-2 py-0.5 rounded">
                  {member.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
