"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  masterPlanCorridors,
  type MasterPlanCorridor,
  type MasterPlanItem,
} from "@/data/masterPlans";

type MasterPlansExplorerProps = {
  plans: MasterPlanItem[];
};

export function MasterPlansExplorer({ plans }: MasterPlansExplorerProps) {
  const [selectedCorridor, setSelectedCorridor] =
    useState<MasterPlanCorridor>("All Maps");
  const [query, setQuery] = useState("");
  const [lightboxPlan, setLightboxPlan] = useState<MasterPlanItem | null>(null);

  const filteredPlans = useMemo(() => {
    const q = query.trim().toLowerCase();
    return plans.filter((plan) => {
      const matchesCorridor =
        selectedCorridor === "All Maps" || plan.corridor === selectedCorridor;
      if (!matchesCorridor) {
        return false;
      }
      if (!q) {
        return true;
      }
      const haystack = [
        plan.title,
        plan.shortTitle,
        plan.drawingNo,
        plan.coverage,
        plan.summary,
        ...plan.highlights,
        ...plan.keywords,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [plans, selectedCorridor, query]);

  return (
    <div className="space-y-8">
      {/* Filter & Search Bar */}
      <div className="rounded-xl border border-black/10 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filter master plans by Mohali and New Chandigarh corridor"
            className="flex flex-wrap gap-2"
          >
            {masterPlanCorridors.map((corridor) => {
              const active = selectedCorridor === corridor;
              const count =
                corridor === "All Maps"
                  ? plans.length
                  : plans.filter((p) => p.corridor === corridor).length;
              return (
                <button
                  key={corridor}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCorridor(corridor)}
                  className={`inline-flex min-h-10 items-center gap-2 rounded-md px-3.5 text-xs font-bold uppercase tracking-wider transition focus-visible:outline-2 focus-visible:outline-[#10383a] ${
                    active
                      ? "bg-[#10383a] text-[#f2d68c] shadow-sm"
                      : "border border-slate-200 bg-[#faf8f2] text-slate-700 hover:border-[#d6a74e] hover:text-[#10383a]"
                  }`}
                >
                  <span>{corridor}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                      active
                        ? "bg-[#d6a74e] text-[#10383a]"
                        : "bg-slate-200 text-slate-700"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:max-w-xs">
            <label htmlFor="master-plan-search" className="sr-only">
              Search sector number, township, or drawing code
            </label>
            <input
              id="master-plan-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search sector, Eco City, IT City, 2254/17..."
              className="h-11 w-full rounded-md border border-slate-300 bg-[#faf8f2] pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-500 focus:border-[#10383a] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#10383a]/15"
            />
            <SearchIcon />
          </div>
        </div>
      </div>

      {/* Results Grid */}
      {filteredPlans.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
          <p className="text-base font-semibold text-[#10383a]">
            No maps match &ldquo;{query}&rdquo;.
          </p>
          <p className="mt-1 text-sm text-slate-600">
            Clear the search filter or select All Maps to view all 9 official GMADA drawings.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCorridor("All Maps");
            }}
            className="mt-4 inline-flex h-10 items-center rounded-md bg-[#10383a] px-4 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#0c2b2d]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredPlans.map((plan) => (
            <article
              key={plan.id}
              id={plan.id}
              className="flex flex-col overflow-hidden rounded-xl border border-black/10 bg-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-xl"
            >
              <div className="relative aspect-[16/11] w-full overflow-hidden border-b border-slate-200 bg-[#faf8f2]">
                <Image
                  src={plan.previewImage}
                  alt={plan.previewAlt}
                  fill
                  className="object-contain p-1.5"
                  sizes="(min-width: 1024px) 30vw, (min-width: 768px) 46vw, 100vw"
                />
                <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
                  <span className="rounded bg-[#10383a]/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#f2d68c] backdrop-blur-xs">
                    {plan.corridor}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxPlan(plan)}
                  aria-label={`Inspect preview of ${plan.shortTitle}`}
                  className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white/95 px-2.5 py-1 text-xs font-semibold text-[#10383a] shadow-sm transition hover:border-[#d6a74e] hover:bg-[#10383a] hover:text-white"
                >
                  <ZoomIcon />
                  <span>Quick Preview</span>
                </button>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#b85f45]">
                  <span>{plan.drawingNo}</span>
                  <span className="text-slate-500">{plan.approvedDate}</span>
                </div>

                <h2 className="mt-2 text-lg font-bold leading-snug text-[#10383a]">
                  {plan.title}
                </h2>

                <p className="mt-1.5 inline-flex w-fit rounded bg-[#edf3ef] px-2.5 py-0.5 text-xs font-semibold text-[#285846]">
                  {plan.coverage}
                </p>

                <p className="mt-3 text-sm leading-6 text-slate-700">
                  {plan.summary}
                </p>

                <ul className="mt-3 space-y-1.5 text-xs leading-5 text-slate-600">
                  {plan.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d6a74e]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-col gap-2 border-t border-slate-100 pt-4">
                  <a
                    href={plan.pdfUrl}
                    download={plan.pdfFileName}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-analytics-placement="master_plans_hub_download"
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#10383a] px-4 text-xs font-bold uppercase tracking-wider text-[#f2d68c] transition hover:bg-[#0c2b2d] hover:text-white"
                  >
                    <DownloadIcon />
                    <span>Download Official PDF ({plan.fileSize})</span>
                  </a>
                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      href={plan.guideHref}
                      className="inline-flex h-9 items-center justify-center rounded-md border border-slate-300 px-2.5 text-center text-xs font-semibold text-[#10383a] transition hover:border-[#d6a74e] hover:bg-[#f7f3e8]"
                    >
                      {plan.guideLabel}
                    </Link>
                    <Link
                      href={plan.areaHref}
                      className="inline-flex h-9 items-center justify-center rounded-md border border-slate-300 px-2.5 text-center text-xs font-semibold text-[#10383a] transition hover:border-[#d6a74e] hover:bg-[#f7f3e8]"
                    >
                      Area Advisory →
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Quick Lightbox Modal */}
      {lightboxPlan ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxPlan.title}
          onClick={() => setLightboxPlan(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-white/15 bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 bg-[#10383a] px-5 py-3 text-white">
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#d6a74e]">
                  {lightboxPlan.drawingNo} • {lightboxPlan.coverage}
                </p>
                <p className="truncate text-sm font-semibold sm:text-base">
                  {lightboxPlan.title}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <a
                  href={lightboxPlan.pdfUrl}
                  download={lightboxPlan.pdfFileName}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 rounded-md bg-[#d6a74e] px-3 text-xs font-bold uppercase tracking-wider text-[#10383a] hover:bg-[#e0b862]"
                >
                  <DownloadIcon />
                  <span>PDF ({lightboxPlan.fileSize})</span>
                </a>
                <button
                  type="button"
                  onClick={() => setLightboxPlan(null)}
                  aria-label="Close map preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/25 text-white hover:bg-white/10"
                >
                  ✕
                </button>
              </div>
            </div>
            <div className="relative flex-1 overflow-auto bg-slate-100 p-4">
              <Image
                src={lightboxPlan.previewImage}
                alt={lightboxPlan.previewAlt}
                width={1800}
                height={1400}
                className="mx-auto h-auto w-full rounded border border-slate-200 bg-white object-contain"
              />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function SearchIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="pointer-events-none absolute top-3 left-3 h-5 w-5 text-slate-400"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  );
}

function ZoomIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-3.5 w-3.5 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
      <path d="M11 8v6" />
      <path d="M8 11h6" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" x2="12" y1="15" y2="3" />
    </svg>
  );
}
