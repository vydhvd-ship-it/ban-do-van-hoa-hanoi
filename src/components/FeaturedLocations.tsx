import { useMemo, useState } from "react";
import CategoryFilter from "./CategoryFilter";
import LocationCard from "./LocationCard";
import { locations, enrichDisplayLocation, orderedLocations, DEFAULT_SHOW_COUNT } from "@/data/locations";
const MAUSOLEUM_ID = "ho-chi-minh-mausoleum";

const getFeaturedThumbnails = (locationImages?: string[]) =>
  locationImages && locationImages.length > 1 ? locationImages.slice(1) : undefined;

const getDetailPreview = (details?: string, paragraphsToShow = 2) => {
  if (!details) return "";

  return details
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)
    .slice(0, paragraphsToShow)
    .join("\n\n");
};

const FeaturedLocations = () => {
  const [showAll, setShowAll] = useState(false);
  const [activeCategory, setActiveCategory] = useState("all");

  const ordered = useMemo(() => orderedLocations(locations), []);
  const displayLocations = useMemo(() => {
    const filtered =
      activeCategory === "all"
        ? ordered
        : ordered.filter((loc) => loc.category === activeCategory);
    const withDisplay = filtered.map(enrichDisplayLocation);
    return showAll ? withDisplay : withDisplay.slice(0, DEFAULT_SHOW_COUNT);
  }, [ordered, showAll, activeCategory]);

  return (
    <section id="locations" className="py-16 md:py-20 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto">
      <div className="text-center mb-10 md:mb-12">
        <p className="text-primary font-medium text-sm tracking-widest uppercase mb-3">Địa điểm nổi bật</p>
        <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4">
          Những điểm đến không thể bỏ lỡ
        </h2>
        <p className="text-muted-foreground text-sm sm:text-base max-w-xl mx-auto">
          Khám phá các di tích, bảo tàng và địa danh văn hoá tiêu biểu nhất của thủ đô nghìn năm.
        </p>
      </div>

      <div className="mb-8 sm:mb-10">
        <CategoryFilter active={activeCategory} onChange={setActiveCategory} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6">
        {displayLocations.map((loc) => {
          const detailPreview =
            loc.id === MAUSOLEUM_ID
              ? getDetailPreview(loc.details, 2) || loc.description
              : loc.description;
          const thumbnails =
            loc.id === MAUSOLEUM_ID ? getFeaturedThumbnails(loc.images) : undefined;

          return (
            <LocationCard 
              key={loc.id}
              id={loc.id}
              image={loc.image}
              title={loc.name}
              category={loc.displayCategory}
              description={detailPreview}
              address={loc.address || ""}
              hours={loc.hours}
              price={loc.fee}
              featured={loc.featured}
              thumbnails={thumbnails}
            />
          );
        })}
      </div>

        <div className="flex justify-center mt-8 sm:mt-10">
        <button
          type="button"
          onClick={() => setShowAll((v) => !v)}
          className="px-4 py-2 rounded-full border border-border text-sm font-medium text-foreground hover:border-primary hover:text-primary transition-colors relative z-30"
        >
          {showAll ? "Thu gọn" : "Xem thêm địa điểm"}
        </button>
      </div>
    </section>
  );
};

export default FeaturedLocations;
