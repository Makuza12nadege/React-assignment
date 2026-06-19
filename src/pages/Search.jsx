import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import PropertyCard from "../components/PropertyCard";
import properties from "../data/properties.json";

const SORT_OPTIONS = ["Price: Low to High", "Price: High to Low", "Top Rated"];
const TYPES = ["All", "Hotels", "Apartments", "Resorts", "Villas"];

function Filters({ filterType, setFilterType }) {
  return (
    <div>
      <p className="font-semibold text-sm mb-2">Property type</p>
      {TYPES.map((t) => (
        <label key={t} className="flex items-center gap-2 text-sm py-0.5 cursor-pointer">
          <input
            type="radio"
            name="type"
            checked={filterType === t}
            onChange={() => setFilterType(t)}
            className="accent-[#003580]"
          />
          {t}
        </label>
      ))}
    </div>
  );
}

export default function Search() {
  const [searchParams] = useSearchParams();
  const destination = searchParams.get("destination") || "";
  const [sort, setSort] = useState(SORT_OPTIONS[0]);
  const [filterType, setFilterType] = useState("All");
  const [drawerOpen, setDrawerOpen] = useState(false);

  let results = properties.filter((p) => {
    const matchDest = destination
      ? p.location.toLowerCase().includes(destination.toLowerCase()) ||
        p.name.toLowerCase().includes(destination.toLowerCase())
      : true;
    return matchDest && (filterType === "All" || p.type === filterType);
  });

  if (sort === "Price: Low to High") results = [...results].sort((a, b) => a.pricePerNight - b.pricePerNight);
  if (sort === "Price: High to Low") results = [...results].sort((a, b) => b.pricePerNight - a.pricePerNight);
  if (sort === "Top Rated") results = [...results].sort((a, b) => b.rating - a.rating);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-xl font-bold mb-1 text-gray-800">
        {destination ? `Results for "${destination}"` : "All properties"}
      </h1>
      <p className="text-sm text-gray-500 mb-4">{results.length} properties found</p>

      {/* Mobile filter toggle */}
      <button
        className="md:hidden mb-4 border border-[#003580] text-[#003580] px-4 py-1.5 rounded text-sm"
        onClick={() => setDrawerOpen(true)}
      >
        ☰ Filters
      </button>

      {/* Mobile drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="bg-white w-72 p-6 overflow-y-auto shadow-xl">
            <button className="mb-4 text-gray-500 text-sm" onClick={() => setDrawerOpen(false)}>✕ Close</button>
            <Filters filterType={filterType} setFilterType={setFilterType} />
          </div>
          <div className="flex-1 bg-black/40" onClick={() => setDrawerOpen(false)} />
        </div>
      )}

      <div className="flex gap-6">
        {/* Desktop sidebar */}
        <aside className="hidden md:block w-56 shrink-0">
          <div className="border rounded-xl p-4">
            <Filters filterType={filterType} setFilterType={setFilterType} />
          </div>
        </aside>

        {/* Results area */}
        <div className="flex-1">
          {/* Sort buttons */}
          <div className="flex flex-wrap items-center gap-2 mb-4 text-sm">
            <span className="text-gray-500">Sort by:</span>
            {SORT_OPTIONS.map((s) => (
              <button
                key={s}
                onClick={() => setSort(s)}
                className={`px-3 py-1 rounded-full border transition ${
                  sort === s ? "bg-[#003580] text-white border-[#003580]" : "border-gray-300 hover:bg-gray-50"
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          {results.length === 0 ? (
            <p className="text-gray-400">No properties match your search.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {results.map((p) => <PropertyCard key={p.id} property={p} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
