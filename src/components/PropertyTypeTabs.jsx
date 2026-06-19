const types = [
  { label: "Hotels", img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=300" },
  { label: "Apartments", img: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=300" },
  { label: "Resorts", img: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=300" },
  { label: "Villas", img: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=300" },
];

export default function PropertyTypeTabs({ active, onChange }) {
  return (
    <section className="max-w-6xl mx-auto px-4 py-6">
      <h2 className="text-xl font-bold mb-4 text-gray-800">Browse by property type</h2>
      <div className="flex gap-3 overflow-x-auto pb-1">
        {types.map((t) => (
          <button
            key={t.label}
            onClick={() => onChange(t.label)}
            className={`flex-shrink-0 rounded-xl overflow-hidden border-2 transition cursor-pointer ${
              active === t.label ? "border-[#003580]" : "border-transparent"
            }`}
          >
            <img src={t.img} alt={t.label} className="w-36 h-24 object-cover" />
            <p className="text-sm font-medium text-center py-1">{t.label}</p>
          </button>
        ))}
      </div>
    </section>
  );
}
