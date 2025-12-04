import Image from 'next/image';

interface Property {
  id: number;
  image: string;
  badge: string;
  price: string;
  title: string;
  location: string;
  beds: number | null;
  baths: number | null;
  area: string;
  type?: string;
  agent: string;
  agentName: string;
}

interface PropertyCardProps {
  property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
      <div className="relative">
        <Image
          src={property.image}
          alt={property.title}
          width={400}
          height={250}
          className="w-full h-48 object-cover"
        />
        <span className="absolute top-3 left-3 bg-green-600 text-white px-2 py-1 rounded text-xs font-semibold">
          {property.badge}
        </span>
        <span className="absolute bottom-3 left-3 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-sm font-semibold">
          {property.price}
        </span>
      </div>

      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{property.title}</h3>

        <div className="flex items-center text-gray-600 mb-3">
          <i className="fas fa-map-marker-alt mr-2"></i>
          <span>{property.location}</span>
        </div>

        <div className="flex justify-between text-sm text-gray-600 mb-4 border-t pt-3">
          {property.beds && (
            <div className="flex items-center">
              <i className="fas fa-bed mr-1"></i>
              <span>{property.beds} Beds</span>
            </div>
          )}
          {property.baths && (
            <div className="flex items-center">
              <i className="fas fa-bath mr-1"></i>
              <span>{property.baths} Baths</span>
            </div>
          )}
          <div className="flex items-center">
            <i className="fas fa-vector-square mr-1"></i>
            <span>{property.area}</span>
          </div>
          {property.type && (
            <div className="flex items-center">
              <i className="fas fa-building mr-1"></i>
              <span>{property.type}</span>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between pt-3 border-t">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-gray-200 rounded-lg flex items-center justify-center text-sm font-semibold text-blue-600 mr-3">
              {property.agent}
            </div>
            <span className="text-sm font-medium text-gray-900">{property.agentName}</span>
          </div>
        </div>
      </div>
    </div>
  );
}