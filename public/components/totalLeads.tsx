import React from "react";

export default function TotalLeads({ filteredData }: { filteredData: any[] }) {
  return (
    <div className="mt-6 text-sm text-slate-600">
      Total Leads: <b>{filteredData.length}</b>
    </div>
  );
}
