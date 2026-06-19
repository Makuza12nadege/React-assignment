import { Link } from "react-router-dom";

export default function PropertyCard({ property }) {
  const { id, name, location, pricePerNight, rating, reviews, images } = property;

  return (
    <Link
      to={`/property/${id}`}
      className="block rounded-xl overflow-hidden shadow hover:shadow-lg transition group border border-gray-100"
    >
      <img
        src={images[0]}
        alt={name}
        className="w-full h-48 object-cover group-hover:scale-105 transition duration-300"
      />
      <div className="p-3">
        <h3 className="font-semibold text-gray-800 truncate">{name}</h3>
        <p className="text-sm text-gray-500">{location}</p>
        <div className="flex items-center justify-between mt-2">
          <span className="bg-[#003580] text-white text-xs font-bold px-2 py-0.5 rounded">
            {rating}
          </span>
          <span className="text-xs text-gray-400">{reviews} reviews</span>
        </div>
        <p className="mt-1 text-sm">
          <span className="font-bold text-gray-800">US${pricePerNight}</span>
          <span className="text-gray-400"> / night</span>
        </p>
      </div>
    </Link>
  );
}
