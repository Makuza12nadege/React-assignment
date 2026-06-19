import { Link } from "react-router-dom";

export default function DealsSection() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-8">
      <div className="bg-[#003580] rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-white">
        <div>
          <h2 className="text-xl font-bold mb-1">Travel more, spend less</h2>
          <p className="text-blue-200 text-sm mb-3">
            Save 10% or more at participating properties — just look for the blue Genius label.
          </p>
          <div className="flex gap-3">
            <Link to="/login" className="bg-white text-[#003580] font-semibold px-4 py-1.5 rounded text-sm hover:bg-gray-100 transition">
              Sign in
            </Link>
            <Link to="/signup" className="border border-white px-4 py-1.5 rounded text-sm hover:bg-white/10 transition">
              Register
            </Link>
          </div>
        </div>
        <span className="text-7xl">🎒</span>
      </div>
    </section>
  );
}
