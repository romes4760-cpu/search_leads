import { Building2, MapPin } from "lucide-react";
import React from "react";

export default function Listview({
  filteredData = [],
  showLead,
}: {
  filteredData: any[];
  showLead: (id: number) => void;
}) {
  return (
    <div className="mt-6 grid gap-4 lg:grid-cols-2">
      {filteredData.map((lead) => (
        <button
          key={lead.id}
          onClick={() => showLead(lead.id)}
          className="rounded-2xl border bg-white p-5 text-left shadow-sm hover:shadow-md"
        >
          <h2 className="text-lg font-bold text-black">
            {lead.title || "No Title"}
          </h2>

          <div className="mt-2 flex items-center gap-2 text-sm text-slate-500">
            <Building2 size={14} />
            Seller: {lead.sellername || "N/A"}
          </div>

          <div className="mt-2 flex items-center gap-2 text-sm text-slate-500">
            <MapPin size={14} />
            Created: {lead.created}
          </div>
        </button>
      ))}
    </div>
  );
}
