"use client";
import { Search } from "lucide-react";
import React, { SetStateAction } from "react";

export default function HeaderSearch({
  search,
  setSearch,
}: {
  search: string;
  setSearch: (value: SetStateAction<string>) => void;
}) {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm">
      <h1 className="text-3xl font-bold text-black">Lead Intelligence CRM</h1>
      <p className="text-sm text-slate-500 mt-2">
        Real-time Tape API integration
      </p>

      {/* SEARCH */}
      <div className="mt-6 flex items-center gap-3 rounded-2xl border bg-slate-50 px-4 py-3">
        <Search size={18} className="text-gray-700 " />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search leads..."
          className="w-full text-gray-700 outline-none"
        />
      </div>
    </div>
  );
}
