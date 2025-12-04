import { Button } from '@/components/ui/button';

export default function CTASection() {
  return (
    <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-700">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">
          List Your Property with Us
        </h2>
        <p className="text-blue-100 text-lg mb-8 max-w-3xl mx-auto">
          Reach thousands of potential buyers and renters across Cambodia. Our platform provides maximum
          visibility for your property with professional presentation and targeted marketing.
        </p>
        <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
          Add Your Property
        </Button>
      </div>
    </section>
  );
}