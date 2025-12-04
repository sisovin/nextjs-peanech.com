import PropertyCard from '@/components/property/property-card';

const featuredProperties = [
  {
    id: 1,
    image: "https://placehold.co/400x300/2563eb/ffffff?text=Modern+Flat+BKK1",
    badge: "For Rent",
    price: "$1,200/month",
    title: "Modern Flat for Rent in BKK1",
    location: "Boulevard Keo Monorom, Phnom Penh",
    beds: 2,
    baths: 2,
    area: "85m²",
    agent: "CB",
    agentName: "CBRE Cambodia"
  },
  {
    id: 2,
    image: "https://placehold.co/400x300/059669/ffffff?text=Luxury+Villa+Toul+Kork",
    badge: "For Sale",
    price: "$450,000",
    title: "Luxury Villa in Toul Kork",
    location: "Toul Kork, Phnom Penh",
    beds: 4,
    baths: 3,
    area: "320m²",
    agent: "KF",
    agentName: "Knight Frank"
  },
  {
    id: 3,
    image: "https://placehold.co/400x300/dc2626/ffffff?text=Ocean+View+Condo",
    badge: "For Sale",
    price: "$280,000",
    title: "Ocean View Condo in Sihanoukville",
    location: "Oceanfront, Sihanoukville",
    beds: 3,
    baths: 2,
    area: "120m²",
    agent: "VT",
    agentName: "VTrust Group"
  },
  {
    id: 4,
    image: "https://placehold.co/400x300/7c3aed/ffffff?text=Land+Siem+Reap",
    badge: "For Sale",
    price: "$180,000",
    title: "Prime Land in Siem Reap",
    location: "Angkor Wat Area, Siem Reap",
    beds: null,
    baths: null,
    area: "1,200m²",
    type: "Commercial",
    agent: "PC",
    agentName: "Property Cambodia"
  }
];

export default function FeaturedProperties() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Featured Properties</h2>
            <p className="text-gray-600">Hand-picked premium listings with excellent value</p>
          </div>
          <a href="#" className="text-blue-600 font-medium flex items-center gap-2 hover:text-blue-700">
            View All <i className="fas fa-arrow-right"></i>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </div>
    </section>
  );
}