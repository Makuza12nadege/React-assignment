export default function OffersSection() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-6">
      <h2 className="text-xl font-bold mb-1 text-gray-800">Offers</h2>
      <p className="text-sm text-gray-500 mb-4">Promotions, deals and special offers for you</p>
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Offer card 1 */}
        <div className="flex-1 border rounded-xl overflow-hidden flex flex-col sm:flex-row">
          <div className="p-5 flex-1">
            <h3 className="font-bold text-gray-800 mb-1">No credit card needed</h3>
            <p className="text-sm text-gray-500 mb-3">
              Book now, pay later — free cancellation on most rooms.
            </p>
            <button className="bg-[#003580] text-white text-sm px-4 py-1.5 rounded hover:bg-blue-900 transition">
              Find free cancellation
            </button>
          </div>
          <img
            src="https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?w=300"
            alt="Offer"
            className="w-full sm:w-40 h-36 object-cover"
          />
        </div>

        {/* Offer card 2 */}
        <div className="flex-1 border rounded-xl overflow-hidden flex flex-col sm:flex-row">
          <div className="p-5 flex-1">
            <h3 className="font-bold text-gray-800 mb-1">Fly there, stay there</h3>
            <p className="text-sm text-gray-500 mb-3">
              Save on stays when you book your flight & hotel together.
            </p>
            <button className="bg-[#003580] text-white text-sm px-4 py-1.5 rounded hover:bg-blue-900 transition">
              Explore deals
            </button>
          </div>
          <img
            src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=300"
            alt="Flight deal"
            className="w-full sm:w-40 h-36 object-cover"
          />
        </div>
      </div>
    </section>
  );
}
