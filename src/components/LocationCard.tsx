import { useNavigate } from "react-router-dom";
import { MapPin, Clock, Ticket, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface LocationCardProps {
  id?: string;
  image: string;
  title: string;
  category: string;
  description: string;
  address: string;
  hours?: string;
  price?: string;
  featured?: boolean;
  thumbnails?: string[];
}

const LocationCard = ({ id, image, title, category, description, address, hours, price, featured, thumbnails }: LocationCardProps) => {
  const navigate = useNavigate();

  const handleCardClick = () => {
    if (id) {
      navigate(`/location/${id}`);
    }
  };

  const handleViewDetails = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (id) {
      navigate(`/location/${id}`);
    }
  };

  return (
    <div 
      onClick={handleCardClick}
      className={`group h-full rounded-xl overflow-hidden bg-card shadow-card hover-lift transition-all flex flex-col ${id ? 'cursor-pointer' : 'cursor-default'} ${featured ? "lg:col-span-2 lg:row-span-2 lg:min-h-[44rem]" : ""}`}
    >
      <div className={`relative overflow-hidden ${featured ? "h-64 sm:h-72 lg:h-[26rem]" : "h-48 sm:h-52"}`}>
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3">
          <span className="bg-gradient-warm text-primary-foreground text-[11px] sm:text-xs font-semibold px-2.5 sm:px-3 py-1 rounded-full">
            {category}
          </span>
        </div>
        {price && (
          <div className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 flex items-center gap-1 bg-background/90 backdrop-blur-sm text-foreground text-[11px] sm:text-xs font-medium px-2.5 sm:px-3 py-1 rounded-full">
            <Ticket className="w-3 h-3" />
            {price}
          </div>
        )}
      </div>
      <div className="p-4 sm:p-5 flex flex-col flex-1">
        <h3 className="font-display text-base sm:text-lg font-semibold text-foreground mb-1.5 group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p
          className={`text-muted-foreground text-sm mb-3 ${featured ? "whitespace-pre-line leading-relaxed" : "line-clamp-3"}`}
        >
          {description}
        </p>
        <div className={`text-xs text-muted-foreground mb-4 ${featured ? "space-y-2" : "space-y-2 sm:space-y-0 sm:flex sm:items-center sm:gap-4"}`}>
          <span className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-primary" />
            {address}
          </span>
          {hours && (
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-primary" />
              {hours}
            </span>
          )}
        </div>
        {thumbnails && thumbnails.length > 0 && (
          <div className="mt-3">
            <div className="grid grid-cols-3 gap-2">
              {thumbnails.slice(0, 3).map((thumbnail, index) => (
                <div
                  key={`${id ?? title}-thumbnail-${index}`}
                  className="overflow-hidden rounded-md border border-border/70"
                >
                  <img
                    src={thumbnail}
                    alt={`${title} ảnh thu nhỏ ${index + 1}`}
                    loading="lazy"
                    className="w-full h-16 sm:h-20 object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
        {id && (
          <Button 
            onClick={handleViewDetails}
            variant="outline"
            size="sm"
            className="w-full gap-2 mt-auto"
          >
            Xem chi tiết
            <ChevronRight className="w-4 h-4" />
          </Button>
        )}

        
      </div>
    </div>
  );
};

export default LocationCard;
