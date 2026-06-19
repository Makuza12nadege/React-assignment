import { Link } from "react-router-dom";
import properties from "../data/properties.json";

export default function WeekendDeals() {
  // Use last 4 properties as "weekend deals"
  const deals = properties.slice(-4);

  return (
    <section className="max-w-6xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-800">Deals for the weekend</h2>
        <a href="#" className="text-[#003580] text-sm hover:underline">See all deals →</a>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-2 lg:grid lg:grid-cols-4 lg:overflow-visible">
        {deals.map((p) => (
          <Link
            key={p.id}
            to={`/property/${p.id}`}
            className="relative flex-shrink-0 w-56 lg:w-auto rounded-xl overflow-hidden border shadow-sm group block"
          >
            {/* Discount badge */}
            <span className="absolute top-2 left-2 z-10 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded">
              % Deal
            </span>
            <img
              src={p.images[0]}
              alt={p.name}
              className="w-full h-40 object-cover group-hover:scale-105 transition duration-300"
            />
            <div className="p-3">
              <p className="font-semibold text-sm text-gray-800 truncate">{p.name}</p>
              <p className="text-xs text-gray-500">{p.location}</p>
              <div className="flex items-center gap-1 mt-1">
                <span className="bg-[#003580] text-white text-xs font-bold px-1.5 py-0.5 rounded">{p.rating}</span>
              </div>
              <p className="text-xs mt-1">
                <span className="line-through text-gray-400 mr-1">US${p.pricePerNight + 30}</span>
                <span className="font-bold text-gray-800">US${p.pricePerNight}</span>
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
