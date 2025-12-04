import { Button } from '@/components/ui/button';

export default function DownloadApp() {
  return (
    <section className="py-16 bg-blue-600">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-2xl font-bold text-white mb-4">
          Download Our Mobile App
        </h2>
        <p className="text-blue-100 mb-8">
          Get the best property search experience on your mobile device
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
          <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 flex items-center gap-2">
            <i className="fab fa-apple text-xl"></i>
            App Store
          </Button>
          <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white flex items-center gap-2">
            <i className="fab fa-google-play text-xl"></i>
            Google Play
          </Button>
        </div>
      </div>
    </section>
  );
}