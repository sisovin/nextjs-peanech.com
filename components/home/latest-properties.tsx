import PropertyCard from "@/components/property/property-card";

const latestProperties = [
  {
    id: 1,
    image: "https://placehold.co/400x300/ea580c/ffffff?text=New+Condo+Project",
    badge: "For Sale",
    price: "$320,000",
    title: "New Condo Project in Phnom Penh",
    location: "Chamkarmon, Phnom Penh",
    beds: 2,
    baths: 2,
    area: "95m²",
    agent: "HG",
    agentName: "Habitat Group"
  },
  {
    id: 2,
    image: "https://placehold.co/400x300/0891b2/ffffff?text=Townhouse+Rental",
    badge: "For Rent",
    price: "$1,800/month",
    title: "Modern Townhouse for Rent",
    location: "7 Makara, Phnom Penh",
    beds: 3,
    baths: 3,
    area: "220m²",
    agent: "RC",
    agentName: "Realty Cambodia"
  },
  {
    id: 3,
    image: "https://placehold.co/400x300/16a34a/ffffff?text=Commercial+Space",
    badge: "For Rent",
    price: "$3,500/month",
    title: "Commercial Office Space",
    location: "Central Business District, Phnom Penh",
    beds: null,
    baths: null,
    area: "450m²",
    type: "Office",
    agent: "CB",
    agentName: "CBRE Cambodia"
  },
  {
    id: 4,
    image: "https://placehold.co/400x300/9333ea/ffffff?text=Luxury+Penthouse",
    badge: "For Sale",
    price: "$650,000",
    title: "Luxury Penthouse in Sihanoukville",
    location: "Oceanfront, Sihanoukville",
    beds: 4,
    baths: 4,
    area: "280m²",
    agent: "VT",
    agentName: "VTrust Group"
  }
];

export default function LatestProperties() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Latest Properties</h2>
            <p className="text-gray-600">Recently listed properties added to our platform</p>
          </div>
          <a href="#" className="text-blue-600 font-medium flex items-center gap-2 hover:text-blue-700">
            View All <i className="fas fa-arrow-right"></i>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {latestProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </div>
    </section>
  );
}