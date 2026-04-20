"use client";

import { use } from "react";
import { useQuery } from "@tanstack/react-query";
import { getLead } from "@/utils/backend";

/* =========================
   HELPERS
========================= */

function stripHtml(html: string) {
  if (!html) return "";
  return html.replace(/<[^>]*>/g, "").trim();
}

function extractFieldsOnly(record: any) {
  if (!record?.fields) return [];

  return record.fields
    .map((field: any) => {
      const key = field.external_id || field.label;
      const label = field.label || key;
      const fieldType = field.field_type;

      if (!key) return null;

      let value: any = null;

      switch (fieldType) {
        // single text
        case "single_text":
          value = field.values?.[0]?.value || null;
          break;

        // rich text / html
        case "multi_text":
          value = stripHtml(
            field.values?.[0]?.unformatted_value ||
              field.values?.[0]?.value ||
              ""
          );
          break;

        // multiple phone numbers
        case "multi_phone":
          value = field.values?.map((v: any) => v.value).filter(Boolean) || [];
          break;

        // multiple emails
        case "multi_email":
          value = field.values?.map((v: any) => v.value).filter(Boolean) || [];
          break;

        // links / urls
        case "multi_link":
          value =
            field.values
              ?.map((v: any) => v.url || v.original_url)
              .filter(Boolean) || [];
          break;

        // files / attachments
        case "multi_attachment":
          value =
            field.values
              ?.map((v: any) => ({
                name: v.value?.name,
                url: v.value?.view_url || v.value?.download_url,
              }))
              .filter((v: any) => v.url) || [];
          break;

        // fallback
        default:
          value =
            field.values?.map((v: any) => v.value ?? v).filter(Boolean) || [];
      }

      return {
        key,
        label,
        type: fieldType,
        value,
      };
    })
    .filter(Boolean);
}

/* =========================
   PAGE
========================= */

export default function Page({ params }: { params: Promise<{ id: number }> }) {
  const { id } = use(params);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["leads", id],
    queryFn: () => getLead(id),
  });

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC]">
        <div className="animate-pulse text-sm text-slate-500">
          Loading lead details...
        </div>
      </div>
    );
  }

  if (isError || !data?.data) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC] text-slate-500">
        Lead not found.
      </div>
    );
  }

  const lead = data.data;
  const leadFields = extractFieldsOnly(lead);

  return (
    <main className="min-h-screen bg-[#F8FAFC] px-4 py-10">
      <div className="mx-auto max-w-5xl space-y-6">
        {/* HEADER */}
        <section className="rounded-3xl border bg-white p-8 shadow-sm">
          <p className="text-xs uppercase tracking-widest text-[#0F4C81]">
            Lead Fields View
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            {lead.title}
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Record ID: {lead.record_id}
          </p>
        </section>

        {/* FIELDS */}
        <section className="rounded-3xl border bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-sm font-semibold text-[#0F4C81]">Fields</h2>

          <div className="grid gap-4 md:grid-cols-2">
            {leadFields.map((field: any) => (
              <div
                key={field.key}
                className="rounded-2xl border bg-[#F8FAFC] p-4"
              >
                <p className="text-xs font-semibold uppercase text-slate-500">
                  {field.label}
                </p>

                <div className="mt-2 text-sm text-slate-800 space-y-2">
                  {/* FILES */}
                  {field.type === "multi_attachment" &&
                    field.value.map((file: any, index: number) => (
                      <a
                        key={index}
                        href={file.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-[#0F4C81] underline"
                      >
                        {file.name || "View File"}
                      </a>
                    ))}

                  {/* PHONES / EMAILS / LINKS */}
                  {(field.type === "multi_phone" ||
                    field.type === "multi_email" ||
                    field.type === "multi_link") &&
                    field.value.map((item: string, index: number) => (
                      <p key={index}>{item}</p>
                    ))}

                  {/* NORMAL TEXT */}
                  {field.type !== "multi_attachment" &&
                    field.type !== "multi_phone" &&
                    field.type !== "multi_email" &&
                    field.type !== "multi_link" && (
                      <p>{String(field.value || "-")}</p>
                    )}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
