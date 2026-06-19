import { useNavigate } from "react-router-dom";

const destinations = [
  { name: "Kigali", flag: "🇷🇼", img: "https://images.unsplash.com/photo-1611348586804-61bf6c080437?w=600" },
  { name: "Nairobi", flag: "🇰🇪", img: "https://images.unsplash.com/photo-1523805009345-7448845a9e53?w=600" },
  { name: "Paris", flag: "🇫🇷", img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600" },
  { name: "Gisenyi", flag: "🇷🇼", img: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600" },
  { name: "Dubai", flag: "🇦🇪", img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600" },
];

export default function TrendingDestinations() {
  const navigate = useNavigate();

  const Card = ({ d, tall }) => (
    <button
      onClick={() => navigate(`/search?destination=${d.name}`)}
      className={`relative rounded-xl overflow-hidden group cursor-pointer w-full ${tall ? "h-52" : "h-36"}`}
    >
      <img src={d.img} alt={d.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
      <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition" />
      <span className="absolute bottom-3 left-3 text-white font-bold text-lg drop-shadow">
        {d.name} {d.flag}
      </span>
    </button>
  );

  return (
    <section className="max-w-6xl mx-auto px-4 py-6">
      <h2 className="text-xl font-bold mb-1 text-gray-800">Trending destinations</h2>
      <p className="text-sm text-gray-500 mb-4">Most popular choices for travelers from Rwanda</p>

      {/* Top row: 2 large cards */}
      <div className="grid grid-cols-2 gap-3 mb-3">
        {destinations.slice(0, 2).map((d) => <Card key={d.name} d={d} tall />)}
      </div>

      {/* Bottom row: 3 smaller cards */}
      <div className="grid grid-cols-3 gap-3">
        {destinations.slice(2).map((d) => <Card key={d.name} d={d} />)}
      </div>
    </section>
  );
}
