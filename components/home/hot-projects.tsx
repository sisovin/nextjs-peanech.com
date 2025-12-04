import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const hotProjects = [
  {
    id: '1',
    title: 'Diamond Island Development',
    location: 'Phnom Penh',
    price: 'From $150,000',
    image: 'https://placehold.co/300x200/2563eb/ffffff?text=Diamond+Island',
    status: 'Under Construction'
  },
  {
    id: '2',
    title: 'Angkor Paradise Resort',
    location: 'Siem Reap',
    price: 'From $200,000',
    image: 'https://placehold.co/300x200/2563eb/ffffff?text=Angkor+Paradise',
    status: 'New Launch'
  },
  {
    id: '3',
    title: 'Coastal Heights',
    location: 'Sihanoukville',
    price: 'From $100,000',
    image: 'https://placehold.co/300x200/2563eb/ffffff?text=Coastal+Heights',
    status: 'Ready to Move'
  },
  {
    id: '4',
    title: 'Royal City Complex',
    location: 'Phnom Penh',
    price: 'From $300,000',
    image: 'https://placehold.co/300x200/2563eb/ffffff?text=Royal+City',
    status: 'Pre-launch'
  },
  {
    id: '5',
    title: 'Toul Kork Modern Living',
    location: 'Phnom Penh',
    price: 'From $180,000',
    image: 'https://placehold.co/300x200/2563eb/ffffff?text=Toul+Kork+Modern',
    status: 'Under Construction'
  }
];

export default function HotProjects() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Hot New Developments
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Be the first to know about upcoming projects and investment opportunities
          </p>
        </div>

        <div className="flex gap-6 overflow-x-auto pb-4">
          {hotProjects.map((project) => (
            <Card key={project.id} className="min-w-[300px] overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative">
                <Image
                  src={project.image}
                  alt={project.title}
                  width={300}
                  height={200}
                  className="w-full h-48 object-cover"
                />
                <Badge className="absolute top-3 left-3 bg-orange-600">
                  {project.status}
                </Badge>
              </div>

              <CardContent className="p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {project.title}
                </h3>
                <div className="flex items-center text-gray-600 mb-2">
                  <i className="fas fa-map-marker-alt mr-2"></i>
                  <span>{project.location}</span>
                </div>
                <div className="text-blue-600 font-semibold mb-3">
                  {project.price}
                </div>
                <Link
                  href={`/projects/${project.id}`}
                  className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                >
                  Learn More →
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}