"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ListingCard } from "@/components/ListingCard";
import type { PropertyListing } from "@/data/listings";

type FilterValue = "All" | "Flats" | "Plots & land" | "Commercial" | "Ready to move";

const filters: FilterValue[] = ["All", "Flats", "Plots & land", "Commercial", "Ready to move"];

export function ListingsExplorer({ listings }: { listings: PropertyListing[] }) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("All");

  const [flatBudget, setFlatBudget] = useState("");
  const byCategory = useMemo(() => {
    if (activeFilter === "Flats") {
      return listings.filter((listing) => listing.category === "Flat");
    }

    if (activeFilter === "Plots & land") {
      return listings.filter((listing) => ["Plot", "Land"].includes(listing.category));
    }

    if (activeFilter === "Commercial") {
      return listings.filter((listing) => listing.category === "Commercial");
    }

    if (activeFilter === "Ready to move") {
      return listings.filter((listing) => listing.status === "Ready to move");
    }

    return listings;
  }, [activeFilter, listings]);

  const budgetActive = activeFilter === "Flats" && flatBudget !== "";
  const pricedFlatCount = byCategory.filter((item) => item.askingPriceInr !== undefined).length;
  const countWithinBudget = (lakh: number) =>
    byCategory.filter((item) => item.askingPriceInr !== undefined && item.askingPriceInr <= lakh * 100000).length;
  const filteredListings = !budgetActive
    ? byCategory
    : byCategory.filter(({ askingPriceInr }) =>
        flatBudget === "unknown"
          ? askingPriceInr === undefined
          : askingPriceInr !== undefined && askingPriceInr <= Number(flatBudget) * 100000,
      );

  return (
    <div>
      <div
        className="flex gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:overflow-visible"
        aria-label="Filter property listings"
      >
        {filters.map((filter) => {
          const isActive = filter === activeFilter;

          return (
            <button
              key={filter}
              type="button"
              onClick={() => {
                setActiveFilter(filter);
                setFlatBudget("");
              }}
              aria-pressed={isActive}
              className={`min-h-11 shrink-0 rounded-full border px-4 text-sm font-semibold transition focus:outline-none focus:ring-4 focus:ring-[#d6a74e]/25 ${
                isActive
                  ? "border-[#10383a] bg-[#10383a] text-white"
                  : "border-slate-300 bg-white text-[#10383a] hover:border-[#10383a]"
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      {activeFilter === "Flats" && (
        <div className="mt-3 flex flex-wrap items-end gap-4 rounded-xl border border-slate-200 bg-white p-4">
          <label className="font-semibold text-[#10383a]">
            Flat budget
            <select
              className="mt-2 block rounded-lg border border-slate-400 bg-white px-3 py-3 font-normal"
              value={flatBudget}
              onChange={(e) => setFlatBudget(e.target.value)}
            >
              <option value="">All flats ({byCategory.length})</option>
              <option value="60">Up to ₹60 lakh ({countWithinBudget(60)})</option>
              <option value="80">Up to ₹80 lakh ({countWithinBudget(80)})</option>
              <option value="100">Up to ₹1 crore ({countWithinBudget(100)})</option>
              <option value="unknown">Price on enquiry ({byCategory.length - pricedFlatCount})</option>
            </select>
          </label>
          <Link className="py-3 font-semibold text-clay hover:underline" href="/blog/zirakpur-pr7-kharar-sector-115-flat-rates-collector-rate-buyers-guide">
            Compare Zirakpur &amp; Kharar budgets →
          </Link>
        </div>
      )}
      {budgetActive && filteredListings.length === 0 && (
        <div
          className="mt-4 rounded-xl border border-[#ded9cd] bg-white p-5 text-sm leading-6 text-slate-700"
          role="status"
        >
          <p className="font-semibold text-[#10383a]">
            No flat currently shows a published rupee price within ₹{flatBudget} lakh.
          </p>
          <p className="mt-1">
            Both current flat listings require confirming final commercial terms on enquiry.
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-4">
            <button
              type="button"
              className="cursor-pointer rounded-md bg-[#10383a] px-4 py-2 font-semibold text-white transition hover:bg-[#0c2b2d]"
              onClick={() => setFlatBudget("")}
            >
              Show all flats ({byCategory.length})
            </button>
            <Link className="font-semibold text-clay hover:underline" href="/blog/zirakpur-pr7-kharar-sector-115-flat-rates-collector-rate-buyers-guide">
              Compare Zirakpur &amp; Kharar flat rates →
            </Link>
            <Link className="font-semibold text-[#10383a] hover:underline" href="/contact">
              Ask about flats under ₹{flatBudget} lakh →
            </Link>
          </div>
        </div>
      )}

      <p className="mt-3 text-sm text-slate-600" aria-live="polite">
        Showing {filteredListings.length} of {listings.length} listings
      </p>

      <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filteredListings.map((listing) => (
          <ListingCard key={listing.slug} listing={listing} />
        ))}
      </div>
    </div>
  );
}
