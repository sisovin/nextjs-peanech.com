import Link from 'next/link';

const locations = [
  {
    name: 'Phnom Penh',
    properties: '1,247 properties',
    icon: 'fas fa-city',
    href: '/properties?location=phnom-penh'
  },
  {
    name: 'Siem Reap',
    properties: '432 properties',
    icon: 'fas fa-landmark',
    href: '/properties?location=siem-reap'
  },
  {
    name: 'Sihanoukville',
    properties: '389 properties',
    icon: 'fas fa-umbrella-beach',
    href: '/properties?location=sihanoukville'
  },
  {
    name: 'Kep',
    properties: '156 properties',
    icon: 'fas fa-water',
    href: '/properties?location=kep'
  },
  {
    name: 'Kampot',
    properties: '134 properties',
    icon: 'fas fa-tree',
    href: '/properties?location=kampot'
  },
  {
    name: 'Chamkarmon',
    properties: '321 properties',
    icon: 'fas fa-building',
    href: '/properties?location=chamkarmon'
  },
  {
    name: 'Toul Kork',
    properties: '289 properties',
    icon: 'fas fa-home',
    href: '/properties?location=toul-kork'
  },
  {
    name: '7 Makara',
    properties: '245 properties',
    icon: 'fas fa-city',
    href: '/properties?location=7-makara'
  }
];

export default function LocationFilters() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Explore by Location
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Find properties in your preferred location across Cambodia
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {locations.map((location) => (
            <Link
              key={location.name}
              href={location.href}
              className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow border border-gray-100 hover:border-blue-200"
            >
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                  <i className={`${location.icon} text-blue-600 text-xl`}></i>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {location.name}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {location.properties}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}