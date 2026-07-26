import { createFileRoute } from "@tanstack/react-router";
import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { AppBar, Screen } from "@/components/app-bar";
import { SearchResultCard, StickyCartBar } from "@/components/medicine-cards";
import { medicines, pharmacyName } from "@/data/mock";

export const Route = createFileRoute("/search")({
  head: () => ({
    meta: [
      { title: "Search medicines — MediOrder" },
      {
        name: "description",
        content: "Search a medicine and compare prices offered by nearby pharmacies.",
      },
      { property: "og:title", content: "Search medicines — MediOrder" },
      {
        property: "og:description",
        content: "Compare the same molecule across multiple pharmacies before you order.",
      },
    ],
  }),
  component: SearchScreen,
});

function SearchScreen() {
  const [query, setQuery] = useState("Paracetamol");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return medicines.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.generic.toLowerCase().includes(q) ||
        pharmacyName(m.pharmacyId).toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <>
      <AppBar title="Search Medicines" showCart />
      <Screen className="space-y-3">
        <div
          className="flex h-13 items-center gap-3 rounded-btn border border-border bg-surface px-4"
          style={{ height: 52 }}
        >
          <Search size={20} strokeWidth={1.75} className="text-text-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search medicines"
            placeholder="Search medicine / generic"
            className="flex-1 bg-transparent text-[15px] text-text outline-none placeholder:text-text-muted"
          />
          {query && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setQuery("")}
              className="press flex size-8 items-center justify-center rounded-full text-text-muted"
            >
              <X size={18} strokeWidth={1.75} />
            </button>
          )}
        </div>

        {results.length === 0 ? (
          <p className="py-16 text-center text-[14px] text-text-muted">
            {query ? `No medicines found for "${query}".` : "Start typing to search medicines."}
          </p>
        ) : (
          results.map((m) => <SearchResultCard key={m.id} listing={m} />)
        )}
      </Screen>
      <StickyCartBar />
    </>
  );
}
