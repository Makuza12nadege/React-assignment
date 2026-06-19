const columns = [
  {
    title: "Support",
    links: ["Manage your trips", "Contact Customer Service", "Safety Resource Center", "Car rental customer service"],
  },
  {
    title: "Discover",
    links: ["Genius loyalty program", "Travel articles", "Seasonal & holiday deals", "Traveler Review Awards", "Flight finder", "Restaurant reservations"],
  },
  {
    title: "Terms & settings",
    links: ["Privacy Notice", "Terms of Service", "Partner dispute", "Accessibility Statement", "Modern Slavery Statement"],
  },
  {
    title: "Partners",
    links: ["Extranet login", "Partner help", "List your property", "Become an affiliate"],
  },
  {
    title: "About",
    links: ["About StayEase", "How we work", "News center", "Careers", "Investor relations", "Corporate contact"],
  },
];

export default function Footer() {
  return (
    <footer className="bg-white border-t mt-12">
      {/* Main link columns */}
      <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 text-sm text-gray-600">
        {columns.map((col) => (
          <div key={col.title}>
            <h4 className="font-semibold text-gray-800 mb-3">{col.title}</h4>
            {col.links.map((link) => (
              <a key={link} href="#" className="block mb-1.5 hover:underline text-xs">
                {link}
              </a>
            ))}
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div className="border-t">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-400">
          <p>Copyright © 2025 StayEase™. All rights reserved.</p>
          {/* Partner brand strip */}
          <div className="flex items-center gap-3 text-sm font-semibold text-gray-500">
            <span className="text-[#003580]">StayEase</span>
            <span className="text-purple-600">PriceAlly</span>
            <span className="text-orange-500">AgodaClone</span>
            <span className="text-blue-400">Rentalz</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
