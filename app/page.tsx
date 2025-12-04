import Hero from "@/components/home/hero";
import FeaturedProperties from "@/components/home/featured-properties";
import HotProjects from "@/components/home/hot-projects";
import LatestProperties from "@/components/home/latest-properties";
import LocationFilters from "@/components/home/location-filters";
import CTASection from "@/components/home/cta-section";
import NewsSection from "@/components/home/news-section";
import PartnersSection from "@/components/home/partners-section";
import DownloadApp from "@/components/home/download-app";

export default function Home() {
  return (
    <div>
      <Hero />
      <FeaturedProperties />
      <HotProjects />
      <LatestProperties />
      <LocationFilters />
      <CTASection />
      <NewsSection />
      <PartnersSection />
      <DownloadApp />
    </div>
  );
}
