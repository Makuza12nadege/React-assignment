import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import properties from "../data/properties.json";

// Static mock reviews — same structure for every property
const mockReviews = [
  { name: "Alice M.", comment: "Amazing stay, highly recommend!", score: 9.2 },
  { name: "John K.", comment: "Clean rooms and friendly staff.", score: 8.8 },
  { name: "Sara N.", comment: "Great value for money!", score: 9.0 },
];

export default function PropertyDetails() {
  const { id } = useParams();
  const property = properties.find((p) => p.id === id);
  const [lightbox, setLightbox] = useState(null);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(1);

  if (!property) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-16 text-center">
        <p className="text-gray-500 text-lg">Property not found.</p>
        <Link to="/" className="text-[#003580] underline mt-4 inline-block">Back to home</Link>
      </div>
    );
  }

  const { name, location, rating, reviews, description, images, amenities, roomTypes, pricePerNight } = property;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800">{name}</h1>
      <p className="text-gray-500 text-sm mb-4">{location}</p>

      {/* Image gallery */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mb-6">
        {images.map((img, i) => (
          <button key={i} onClick={() => setLightbox(img)} className="overflow-hidden rounded-xl">
            <img src={img} alt={`${name} ${i + 1}`} className="w-full h-44 object-cover hover:scale-105 transition" />
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center" onClick={() => setLightbox(null)}>
          <img src={lightbox} alt="Preview" className="max-w-3xl w-full rounded-xl px-4" />
        </div>
      )}

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Main content */}
        <div className="flex-1">
          <p className="text-gray-700 mb-6 leading-relaxed">{description}</p>

          <h2 className="text-lg font-bold mb-3">Amenities</h2>
          <ul className="grid grid-cols-2 gap-2 mb-6">
            {amenities.map((a) => (
              <li key={a} className="flex items-center gap-2 text-sm text-gray-700">
                <span className="text-green-500">✓</span> {a}
              </li>
            ))}
          </ul>

          <h2 className="text-lg font-bold mb-3">Room types</h2>
          <div className="overflow-x-auto mb-6">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-[#003580] text-white">
                  <th className="text-left px-3 py-2">Room</th>
                  <th className="text-left px-3 py-2">Capacity</th>
                  <th className="text-left px-3 py-2">Price/night</th>
                  <th className="px-3 py-2"></th>
                </tr>
              </thead>
              <tbody>
                {roomTypes.map((room) => (
                  <tr key={room.name} className="border-b hover:bg-gray-50">
                    <td className="px-3 py-2">{room.name}</td>
                    <td className="px-3 py-2">{room.capacity} guests</td>
                    <td className="px-3 py-2 font-semibold">US${room.price}</td>
                    <td className="px-3 py-2">
                      <button className="bg-[#febb02] hover:bg-yellow-400 text-[#003580] font-semibold px-3 py-1 rounded text-xs transition">
                        Reserve
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="text-lg font-bold mb-3">Guest reviews</h2>
          <div className="space-y-3">
            {mockReviews.map((r) => (
              <div key={r.name} className="border rounded-xl p-3">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-semibold text-sm">{r.name}</span>
                  <span className="bg-[#003580] text-white text-xs px-2 py-0.5 rounded">{r.score}</span>
                </div>
                <p className="text-sm text-gray-600">{r.comment}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Booking widget */}
        <aside className="w-full lg:w-72 shrink-0">
          <div className="border rounded-xl p-5 lg:sticky lg:top-24 shadow-sm">
            <p className="text-2xl font-bold text-gray-800 mb-1">
              US${pricePerNight}
              <span className="text-sm font-normal text-gray-400"> / night</span>
            </p>
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-[#003580] text-white text-xs font-bold px-2 py-0.5 rounded">{rating}</span>
              <span className="text-xs text-gray-400">{reviews} reviews</span>
            </div>
            <div className="space-y-2 text-sm">
              <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)}
                className="w-full border rounded px-3 py-2 focus:outline-none" />
              <input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)}
                className="w-full border rounded px-3 py-2 focus:outline-none" />
              <select value={guests} onChange={(e) => setGuests(e.target.value)}
                className="w-full border rounded px-3 py-2 focus:outline-none">
                {[1, 2, 3, 4].map((n) => (
                  <option key={n} value={n}>{n} {n === 1 ? "adult" : "adults"}</option>
                ))}
              </select>
            </div>
            <button className="mt-4 w-full bg-[#003580] text-white font-semibold py-2.5 rounded-lg hover:bg-blue-900 transition">
              Reserve now
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
