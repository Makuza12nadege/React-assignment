import { useState } from "react";
import Hero from "../components/Hero";
import WhyUs from "../components/WhyUs";
import OffersSection from "../components/OffersSection";
import PropertyTypeTabs from "../components/PropertyTypeTabs";
import TrendingDestinations from "../components/TrendingDestinations";
import UniqueProperties from "../components/UniqueProperties";
import ExploreRwanda from "../components/ExploreRwanda";
import WeekendDeals from "../components/WeekendDeals";
import DealsSection from "../components/DealsSection";
import PropertyCard from "../components/PropertyCard";
import properties from "../data/properties.json";

const popularTabs = ["Business cities", "International cities", "Countries"];

export default function Home() {
  const [activeType, setActiveType] = useState("Hotels");
  const [popularTab, setPopularTab] = useState("Business cities");
  const filtered = properties.filter((p) => p.type === activeType);

  return (
    <div>
      {/* 1. Hero + search */}
      <Hero />

      {/* 2. Why StayEase */}
      <WhyUs />

      {/* 3. Offers */}
      <OffersSection />

      {/* 4. Browse by property type */}
      <PropertyTypeTabs active={activeType} onChange={setActiveType} />
      <section className="max-w-6xl mx-auto px-4 pb-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filtered.length > 0
            ? filtered.map((p) => <PropertyCard key={p.id} property={p} />)
            : <p className="text-gray-400 col-span-4">No {activeType} listed yet.</p>
          }
        </div>
      </section>

      {/* 5. Trending destinations */}
      <TrendingDestinations />

      {/* 6. Stay at our top unique properties */}
      <UniqueProperties />

      {/* 7. Explore Rwanda */}
      <ExploreRwanda />

      {/* 8. Deals for the weekend */}
      <WeekendDeals />

      {/* 9. Homes guests love */}
      <section className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-800">Homes guests love</h2>
          <a href="#" className="text-[#003580] text-sm hover:underline">Discover homes →</a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {properties.slice(0, 4).map((p) => <PropertyCard key={p.id} property={p} />)}
        </div>
      </section>

      {/* 10. Travel more, spend less (Genius banner) */}
      <DealsSection />

      {/* 11. Popular with travelers from Rwanda */}
      <section className="max-w-6xl mx-auto px-4 py-6">
        <h2 className="text-xl font-bold mb-3 text-gray-800">Popular with travelers from Rwanda</h2>
        {/* Tab pills */}
        <div className="flex gap-2 mb-4">
          {popularTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setPopularTab(tab)}
              className={`px-4 py-1.5 rounded-full text-sm border transition ${
                popularTab === tab
                  ? "bg-[#003580] text-white border-[#003580]"
                  : "border-gray-300 text-gray-600 hover:bg-gray-50"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {properties.slice(4).map((p) => <PropertyCard key={p.id} property={p} />)}
        </div>
      </section>
    </div>
  );
}
