import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const newsArticles = [
  {
    id: '1',
    title: 'Cambodian Real Estate Market Shows Strong Growth in 2024',
    excerpt: 'The property market in Cambodia continues to expand with increasing foreign investment and domestic demand. Latest market analysis reveals significant growth in key sectors.',
    category: 'Market Analysis',
    image: 'https://placehold.co/400x200/2563eb/ffffff?text=Market+Growth+2024',
    date: 'Dec 1, 2024',
    readTime: '5 min read'
  },
  {
    id: '2',
    title: 'Top 10 Investment Opportunities in Phnom Penh',
    excerpt: 'Discover the most promising areas for property investment in Cambodia\'s capital city. Expert insights on emerging neighborhoods and development projects.',
    category: 'Investment',
    image: 'https://placehold.co/400x200/2563eb/ffffff?text=Investment+Opportunities',
    date: 'Nov 28, 2024',
    readTime: '7 min read'
  },
  {
    id: '3',
    title: 'Guide to Buying Property in Siem Reap',
    excerpt: 'Everything you need to know about purchasing real estate in the tourism hub of Cambodia. Legal requirements, market trends, and local insights.',
    category: 'Guide',
    image: 'https://placehold.co/400x200/2563eb/ffffff?text=Siem+Reap+Guide',
    date: 'Nov 25, 2024',
    readTime: '6 min read'
  }
];

export default function NewsSection() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Real Estate News & Guides
            </h2>
            <p className="text-gray-600">
              Stay informed with the latest market insights and property guides
            </p>
          </div>
          <Link
            href="/news"
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            View All News →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsArticles.map((article) => (
            <Card key={article.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative">
                <Image
                  src={article.image}
                  alt={article.title}
                  width={400}
                  height={200}
                  className="w-full h-48 object-cover"
                />
                <Badge className="absolute top-3 left-3 bg-blue-600">
                  {article.category}
                </Badge>
              </div>

              <CardContent className="p-6">
                <Link href={`/news/${article.id}`}>
                  <h3 className="text-lg font-semibold text-gray-900 hover:text-blue-600 mb-3 line-clamp-2">
                    {article.title}
                  </h3>
                </Link>
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {article.excerpt}
                </p>
                <div className="flex justify-between items-center text-sm text-gray-500">
                  <span>{article.date}</span>
                  <span>{article.readTime}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}