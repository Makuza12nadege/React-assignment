import { useState } from "react";
import { Link } from "react-router-dom";

const navLinks = [
  { label: "Stays", icon: "🛏" },
  { label: "Flights", icon: "✈️" },
  { label: "Car rental", icon: "🚗" },
  { label: "Attractions", icon: "🎡" },
  { label: "Airport taxis", icon: "🚖" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("Stays");

  return (
    <header className="bg-[#003580] sticky top-0 z-50">
      {/* Top row: logo | right actions */}
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <Link to="/" className="text-white text-[22px] font-bold shrink-0">
          Stay<span className="text-white">Ease</span><span className="text-[#febb02]">.com</span>
        </Link>

        {/* Desktop right */}
        <div className="hidden md:flex items-center gap-2 text-white text-sm ml-auto">
          <span className="font-medium">USD</span>
          <span className="text-base">🌍</span>
          <span className="w-6 h-6 rounded-full border border-white/60 flex items-center justify-center text-xs cursor-pointer hover:bg-white/10">?</span>
          <a href="#" className="hover:underline px-2">List your property</a>
          <Link to="/signup" className="border border-white px-3 py-1 rounded text-sm font-semibold hover:bg-white/10 transition">
            Register
          </Link>
          <Link to="/login" className="bg-white text-[#003580] px-3 py-1 rounded text-sm font-semibold hover:bg-gray-100 transition">
            Sign in
          </Link>
        </div>

        {/* Hamburger */}
        <button className="md:hidden text-white text-xl" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Nav row */}
      <div className="hidden md:flex max-w-6xl mx-auto px-4 pb-0 gap-1">
        {navLinks.map((l) => (
          <button
            key={l.label}
            onClick={() => setActiveNav(l.label)}
            className={`flex items-center gap-1.5 text-white text-sm px-4 py-2 rounded-t-2xl border transition
              ${activeNav === l.label ? "border-white border-b-[#003580]" : "border-transparent hover:bg-white/10"}`}
          >
            <span className="text-base">{l.icon}</span>
            <span>{l.label}</span>
          </button>
        ))}
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#003580] px-4 pb-4 flex flex-col gap-2 text-white text-sm border-t border-white/20">
          {navLinks.map((l) => (
            <a key={l.label} href="#" className="py-2 border-b border-white/10 flex items-center gap-2">
              {l.icon} {l.label}
            </a>
          ))}
          <a href="#" className="py-2">List your property</a>
          <Link to="/login" className="py-2">Sign in</Link>
          <Link to="/signup" className="mt-1 bg-white text-[#003580] font-semibold px-4 py-2 rounded text-center">
            Register
          </Link>
        </div>
      )}
    </header>
  );
}
