import HeroSection from "@/components/HeroSection";
import FeaturedLocations from "@/components/FeaturedLocations";
import CulturalStories from "@/components/CulturalStories";
import MapPreview from "@/components/MapPreview";
import SiteFooter from "@/components/SiteFooter";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <FeaturedLocations />
      <MapPreview />
      <CulturalStories />
      <SiteFooter />
    </div>
  );
};

export default Index;
