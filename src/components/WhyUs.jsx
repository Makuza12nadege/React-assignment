const reasons = [
  { icon: "🏨", title: "Book now, pay at the property", desc: "FREE cancellation on most rooms" },
  { icon: "⭐", title: "500M+ reviews from fellow travelers", desc: "Get trusted info from guests like you" },
  { icon: "🌍", title: "2+ million properties worldwide", desc: "Hotels, guest houses, apartments, and more" },
  { icon: "🎧", title: "Trusted 24/7 customer service", desc: "We're always here to help" },
];

export default function WhyUs() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-8">
      <h2 className="text-xl font-bold mb-5 text-gray-800">Why StayEase?</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {reasons.map((r) => (
          <div key={r.title} className="flex gap-3 items-start">
            <span className="text-4xl">{r.icon}</span>
            <div>
              <p className="font-semibold text-sm text-gray-800 leading-snug">{r.title}</p>
              <p className="text-xs text-gray-500 mt-1">{r.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
