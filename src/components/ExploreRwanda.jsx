import { useNavigate } from "react-router-dom";

const cities = [
  { name: "Kigali", img: "https://images.unsplash.com/photo-1611348586804-61bf6c080437?w=300" },
  { name: "Gisenyi", img: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=300" },
  { name: "Musanze", img: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=300" },
  { name: "Rubavu", img: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=300" },
  { name: "Nyungwe", img: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=300" },
];

export default function ExploreRwanda() {
  const navigate = useNavigate();

  return (
    <section className="max-w-6xl mx-auto px-4 py-6">
      <h2 className="text-xl font-bold mb-4 text-gray-800">Explore Rwanda</h2>
      <div className="flex gap-3 overflow-x-auto pb-2">
        {cities.map((city) => (
          <button
            key={city.name}
            onClick={() => navigate(`/search?destination=${city.name}`)}
            className="flex-shrink-0 flex flex-col items-center gap-1 cursor-pointer"
          >
            <img
              src={city.img}
              alt={city.name}
              className="w-24 h-20 object-cover rounded-xl hover:opacity-90 transition"
            />
            <span className="text-xs font-medium text-gray-700">{city.name}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
