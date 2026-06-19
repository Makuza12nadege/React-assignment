import SearchBar from "./SearchBar";

export default function Hero() {
  return (
    <div className="bg-[#003580] pb-12">
      <div className="max-w-6xl mx-auto px-4 pt-12 pb-8">
        <h1 className="text-4xl sm:text-5xl font-bold text-white mb-3">
          Find your next stay
        </h1>
        <p className="text-blue-200 text-base mb-8">
          Search deals on hotels, homes, and much more...
        </p>
        <SearchBar />
      </div>
    </div>
  );
}
