import { useState } from "react";
import { Link } from "react-router-dom";
import properties from "../data/properties.json";

export default function UniqueProperties() {
  const [saved, setSaved] = useState([]);

  const toggle = (id) =>
    setSaved((prev) => prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]);

  return (
    <section className="max-w-6xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-800">Stay at our top unique properties</h2>
        <a href="#" className="text-[#003580] text-sm hover:underline">Show all →</a>
      </div>

      {/* Horizontal scroll on mobile, grid on desktop */}
      <div className="flex gap-4 overflow-x-auto pb-2 lg:grid lg:grid-cols-4 lg:overflow-visible">
        {properties.slice(0, 4).map((p) => (
          <div key={p.id} className="relative flex-shrink-0 w-56 lg:w-auto rounded-xl overflow-hidden border shadow-sm group">
            {/* Heart button */}
            <button
              onClick={() => toggle(p.id)}
              className="absolute top-2 right-2 z-10 bg-white rounded-full p-1.5 shadow text-lg leading-none"
              aria-label="Save property"
            >
              {saved.includes(p.id) ? "❤️" : "🤍"}
            </button>

            {/* Genius badge */}
            {p.rating >= 4.7 && (
              <span className="absolute top-2 left-2 z-10 bg-[#003580] text-white text-xs font-bold px-2 py-0.5 rounded">
                Genius
              </span>
            )}

            <Link to={`/property/${p.id}`}>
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
                  <span className="text-xs text-gray-400">{p.reviews} reviews</span>
                </div>
                <p className="text-xs mt-1">
                  <span className="font-bold text-gray-800">US${p.pricePerNight}</span>
                  <span className="text-gray-400"> / night</span>
                </p>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
