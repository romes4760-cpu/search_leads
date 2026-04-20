"use client";

import { useEffect, useMemo, useState } from "react";
import { getLeads } from "@/utils/backend";
import { useRouter } from "next/navigation";
import Listview from "@/public/components/listview";
import ButtonList from "@/public/components/buttonList";
import HeaderSearch from "@/public/components/header";
import TotalLeads from "@/public/components/totalLeads";

/* ------------------ NORMALIZER ------------------ */
const normalizeLeads = (records: any[]) => {
  return records.map((record) => {
    const fieldMap: any = {};

    record.fields?.forEach((field: any) => {
      fieldMap[field.external_id || field.field_id] =
        field.values?.[0]?.value || "";
    });

    return {
      id: record.record_id,
      title: record.title,
      created: record.created_on,
      url: record.record_url,
      ...fieldMap,
    };
  });
};

const categoryList = [
  { appName: "Project 1", catId: "64648" },
  { appName: "Sample", catId: "66209" },
  { appName: "Duplicate", catId: "65171" },
];

const colors = [
  "1E3A5F", // Deep Navy Blue
  "3D5A80", // Professional Steel Blue
  "98C1D9", // Soft Corporate Blue
  "E0FBFC", // Clean Light Accent
];

export default function Home() {
  const router = useRouter();
  const [leads, setLeads] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<any | null>(null);
  const [categoryId, setCategoryId] = useState<string>(categoryList[0].catId);

  /* ------------------ FETCH API ------------------ */

  const getSearchLeads = async (
    search_record: string,
    categoriesId: string
  ) => {
    if (search_record === "") return;
    const { data, message, success } = await getLeads(
      search_record,
      categoriesId
    );

    if (!success) {
      console.log(message);
    }
    const formatted_data = normalizeLeads(data);
    setLeads(formatted_data);
    console.log(data);
  };

  /* optional: live search */
  useEffect(() => {
    getSearchLeads(search, categoryId);
  }, [search]);

  /* ------------------ FILTER (optional safety) ------------------ */
  const filteredData = useMemo(() => {
    return leads.filter((item) =>
      Object.values(item).join(" ").toLowerCase().includes(search.toLowerCase())
    );
  }, [leads, search]);

  const showLeads = (id: number) => {
    router.push(`/lead/${id}`);
  };

  const changeCategories = (id: string) => {
    setCategoryId(id);
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8">
      <div className="mx-auto max-w-6xl">
        {/* HEADER */}
        <HeaderSearch search={search} setSearch={setSearch} />

        {/* CATEGORIES */}
        <ButtonList
          categoryList={categoryList}
          categoryId={categoryId}
          colors={colors}
          changeCategories={(e) => changeCategories(e)}
        />

        {/* TOTAL */}
        <TotalLeads filteredData={filteredData} />

        {/* LIST */}
        <Listview filteredData={filteredData} showLead={(e) => showLeads(e)} />

        {/* DETAILS */}
        {selected && (
          <div className="mt-8 rounded-3xl bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-bold text-black">{selected.title}</h2>

            <div className="mt-4 space-y-2 text-sm text-slate-500">
              {Object.entries(selected).map(([key, value], index) => {
                if (typeof value === "string" || typeof value === "number") {
                  return (
                    <p key={`${key}-${index}`}>
                      <b>{key}:</b> {value}
                    </p>
                  );
                }
                return null;
              })}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
