import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SearchBar() {
  const [destination, setDestination] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2 adults · 0 children · 1 room");
  const [workTrip, setWorkTrip] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/search?destination=${destination}`);
  };

  return (
    <div>
      <form
        onSubmit={handleSearch}
        className="flex flex-col sm:flex-row items-stretch border-[3px] border-[#febb02] rounded overflow-hidden bg-white shadow-lg"
      >
        {/* Destination */}
        <div className="flex items-center flex-1 px-3 gap-2 border-b sm:border-b-0 sm:border-r border-gray-300 min-w-0">
          <svg className="w-5 h-5 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          <input
            type="text"
            placeholder="Where are you going?"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="flex-1 py-3.5 text-sm focus:outline-none placeholder-gray-400 min-w-0"
          />
        </div>

        {/* Dates */}
        <div className="flex items-center px-3 gap-2 border-b sm:border-b-0 sm:border-r border-gray-300">
          <svg className="w-5 h-5 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <div className="flex items-center gap-1 py-3.5 text-sm text-gray-500">
            <input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="focus:outline-none text-sm text-gray-700 w-32"
            />
            <span className="text-gray-300 mx-1">—</span>
            <input
              type="date"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="focus:outline-none text-sm text-gray-700 w-32"
            />
          </div>
        </div>

        {/* Guests */}
        <div className="flex items-center px-3 gap-2 border-b sm:border-b-0 sm:border-r border-gray-300">
          <svg className="w-5 h-5 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          <select
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            className="py-3.5 text-sm text-gray-700 focus:outline-none bg-transparent pr-6"
          >
            {[
              "1 adult · 0 children · 1 room",
              "2 adults · 0 children · 1 room",
              "2 adults · 1 child · 1 room",
              "3 adults · 0 children · 2 rooms",
            ].map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>

        {/* Search button */}
        <button
          type="submit"
          className="bg-[#0071c2] hover:bg-[#003580] text-white font-bold px-7 py-3.5 text-sm transition shrink-0"
        >
          Search
        </button>
      </form>

      {/* Traveling for work checkbox */}
      <label className="flex items-center gap-2 mt-3 text-sm text-white cursor-pointer select-none w-fit">
        <input
          type="checkbox"
          checked={workTrip}
          onChange={(e) => setWorkTrip(e.target.checked)}
          className="w-4 h-4"
        />
        I'm traveling for work
      </label>
    </div>
  );
}
