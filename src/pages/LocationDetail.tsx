import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Clock, Ticket, Globe, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import NotFound from './NotFound';
import { locations } from '@/data/locations';

const LocationDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [currentImage, setCurrentImage] = useState(0);

  // Find location from data
  const location = locations.find(loc => loc.id === id);

  if (!location) {
    return <NotFound />;
  }

  const handleNavigateBack = () => {
    navigate('/');
  };

  const handleDirectionsClick = () => {
    navigate(`/maps?location=${location.id}`);
  };

  const toParagraphs = (text: string) =>
    text
      .split(/\n\s*\n/)
      .map(paragraph => paragraph.trim())
      .filter(Boolean);

  const introParagraphs = toParagraphs(location.description);
  const detailParagraphs = location.details ? toParagraphs(location.details) : [];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between gap-2">
          <Button variant="ghost" size="sm" onClick={handleNavigateBack} className="gap-2">
            <ArrowLeft className="w-4 h-4" />
            Quay lại
          </Button>
          <h1 className="text-sm sm:text-lg font-semibold text-foreground truncate text-right max-w-[60%]">
            {location.name}
          </h1>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        {/* Location Image */}
        <div className="mb-8 rounded-xl overflow-hidden">
          {location.images && location.images.length > 0 ? (
            <div className="relative h-64 sm:h-80 md:h-[500px] bg-muted group">
              <img
                src={location.images[currentImage]}
                alt={`${location.name} - ảnh ${currentImage + 1}`}
                className="w-full h-full object-cover"
              />
              {location.images.length > 1 && (
                <>
                  <button
                    onClick={() =>
                      setCurrentImage(
                        prev => (prev - 1 + location.images!.length) % location.images!.length,
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setCurrentImage(prev => (prev + 1) % location.images!.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                    {location.images.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setCurrentImage(i)}
                        className={`w-2 h-2 rounded-full transition-colors ${i === currentImage ? 'bg-white' : 'bg-white/50'}`}
                      />
                    ))}
                  </div>
                </>
              )}
              <span className="absolute top-4 left-4 bg-gradient-warm text-primary-foreground text-xs font-semibold px-4 py-2 rounded-full">
                Di tích lịch sử
              </span>
            </div>
          ) : (
            <div className="relative h-64 sm:h-80 md:h-[500px] bg-muted flex items-center justify-center text-muted-foreground">
              <p>Hình ảnh địa điểm</p>
              <span className="absolute top-4 left-4 bg-gradient-warm text-primary-foreground text-xs font-semibold px-4 py-2 rounded-full">
                Di tích lịch sử
              </span>
            </div>
          )}
        </div>

        {/* Location Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-10">
          {/* Address Card */}
          {location.address && (
            <Card className="p-4 sm:p-6">
              <div className="flex items-start gap-4">
                <div className="p-2.5 sm:p-3 rounded-lg bg-primary/10">
                  <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Địa chỉ</h3>
                  <p className="text-sm text-muted-foreground">{location.address}</p>
                </div>
              </div>
            </Card>
          )}

          {/* Hours Card */}
          {location.hours && (
            <Card className="p-4 sm:p-6">
              <div className="flex items-start gap-4">
                <div className="p-2.5 sm:p-3 rounded-lg bg-primary/10">
                  <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Giờ mở cửa</h3>
                  <p className="text-sm text-muted-foreground">{location.hours}</p>
                </div>
              </div>
            </Card>
          )}

          {/* Fee Card */}
          {location.fee && (
            <Card className="p-4 sm:p-6">
              <div className="flex items-start gap-4">
                <div className="p-2.5 sm:p-3 rounded-lg bg-primary/10">
                  <Ticket className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Giá vé</h3>
                  <p className="text-sm text-muted-foreground">{location.fee}</p>
                </div>
              </div>
            </Card>
          )}

          {/* Quick Info */}
          <Card className="p-4 sm:p-6">
            <div className="flex items-start gap-4">
              <div className="p-2.5 sm:p-3 rounded-lg bg-primary/10">
                <Globe className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Mã địa điểm</h3>
                <p className="text-sm text-muted-foreground font-mono">{location.id}</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Description Section */}
        <div className="mb-10">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-foreground mb-4">
            Giới thiệu
          </h2>
          <Card className="p-5 sm:p-8 bg-card border">
            <div className="text-foreground text-base sm:text-lg font-medium leading-relaxed">
              {introParagraphs.map((paragraph, index) => (
                <p
                  key={`intro-${location.id}-${index}`}
                  className={index === introParagraphs.length - 1 ? '' : 'mb-4'}
                  style={{ whiteSpace: 'pre-line' }}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Card>
        </div>

        {/* Details Section */}
        {location.details && (
          <div className="mb-10">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-foreground mb-4">
              Thông tin chi tiết
            </h2>
            <Card className="p-5 sm:p-8 bg-card border">
              <div className="text-muted-foreground leading-relaxed text-base">
                {detailParagraphs.map((paragraph, index) => (
                  <p
                    key={`detail-${location.id}-${index}`}
                    className={index === detailParagraphs.length - 1 ? '' : 'mb-4'}
                    style={{ whiteSpace: 'pre-line' }}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </Card>
          </div>
        )}

        {/* CTA Section */}
        <div className="mb-10 p-5 sm:p-8 rounded-xl bg-gradient-warm/5 border border-primary/20">
          <div className="text-center">
            <h3 className="font-display text-lg sm:text-xl font-bold text-foreground mb-3">
              Sẵn sàng khám phá?
            </h3>
            <p className="text-muted-foreground mb-6">
              Ghé thăm {location.name} và trải nghiệm văn hóa Hà Nội
            </p>
            <div className="flex gap-3 sm:gap-4 justify-center flex-wrap">
              <Button size="lg" className="gap-2 w-full sm:w-auto" onClick={handleDirectionsClick}>
                <MapPin className="w-4 h-4" />
                Chỉ đường
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={handleNavigateBack}
                className="w-full sm:w-auto"
              >
                Khám phá thêm
              </Button>
            </div>
          </div>
        </div>
      </main>

      {/* Footer spacing */}
      <div className="h-20" />
    </div>
  );
};

export default LocationDetail;
