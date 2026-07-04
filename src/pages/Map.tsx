import { useEffect, useRef, useState, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, MapPin, Search, X, Menu, Landmark, Building2, Church, TreePine } from 'lucide-react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { locations, type Location, enrichDisplayLocation } from '../data/locations';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useIsMobile } from '@/hooks/use-mobile';
const locationMausoleumImage = "https://ik.imagekit.io/tvlk/blog/2023/10/lang-chu-tich%E2%80%93ho-chi-minh-15.jpg";

// import locationMausoleumImage from '@/assets/location-mausoleum.jpg';
import locationHoankiemImage from '@/assets/location-hoankiem.jpg';
import locationOldQuarterImage from '@/assets/location-oldquarter.jpg';
import locationMuseumImage from '@/assets/location-museum.jpg';
import locationPuppetImage from '@/assets/location-puppet.jpg';
import locationTempleImage from '@/assets/location-temple.jpg';
import storyAlleyImage from '@/assets/story-alley.jpg';

// Mapbox Access Token
mapboxgl.accessToken =
  'pk.eyJ1IjoiaHV5Z3QiLCJhIjoiY21ubnptcHQzMjFqYjJ3cHM2M2FyYnJydyJ9.RCx7Z6cOH_HsRboyj8litQ';

const categories = [
  { id: "all", label: "Tất cả", icon: null },
  { id: "heritage", label: "Di tích lịch sử", icon: Landmark },
  { id: "museum", label: "Bảo tàng", icon: Building2 },
  { id: "temple", label: "Đền chùa", icon: Church },
  { id: "park", label: "Không gian văn hoá", icon: TreePine },
];

const popupGalleryByCategory: Record<Location['category'], string[]> = {
  heritage: [locationMausoleumImage, locationHoankiemImage, locationOldQuarterImage],
  museum: [locationMuseumImage, locationPuppetImage, locationOldQuarterImage],
  temple: [locationTempleImage, locationMausoleumImage, locationHoankiemImage],
  park: [storyAlleyImage, locationHoankiemImage, locationOldQuarterImage],
};

const Map = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const mapContainer = useRef<HTMLDivElement>(null);
  const overlayContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const markerElements = useRef<Record<string, HTMLDivElement>>({});
  const markerUpdateFunctions = useRef<Record<string, () => void>>({});
  const selectedLocationRef = useRef<string | null>(null);
  const [hoveredLocation, setHoveredLocation] = useState<string | null>(null);
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
  const [popupOpen, setPopupOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [imagePreview, setImagePreview] = useState<{ src: string; alt: string } | null>(null);
  const isMobile = useIsMobile();
  const isMobileRef = useRef(false);

  // Filter locations based on search query and category
  const filteredLocations = useMemo(() => {
    let result = locations;

    // Filter by category
    if (activeCategory !== 'all') {
      result = result.filter(location => location.category === activeCategory);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(location =>
        location.name.toLowerCase().includes(query) ||
        location.description.toLowerCase().includes(query) ||
        location.address?.toLowerCase().includes(query)
      );
    }

    return result;
  }, [searchQuery, activeCategory]);

  const updateMarkerPositions = () => {
    if (!map.current || !overlayContainer.current) return;

    locations.forEach(location => {
      const markerElement = markerElements.current[location.id];
      if (!markerElement) return;

      const screenCoords = map.current!.project([location.lng, location.lat]);
      markerElement.style.left = `${screenCoords.x}px`;
      markerElement.style.top = `${screenCoords.y}px`;
    });
  };

  const getMarkerSizeForZoom = (zoom: number) => {
    const t = Math.max(0, Math.min(1, (zoom - 10) / (16 - 10)));
    const size = Math.round(20 + t * (52 - 20));
    const fontSize = Math.round(10 + t * (24 - 10));
    return { size: `${size}px`, fontSize: `${fontSize}px` };
  };

  const updateMarkerSizes = () => {
    if (!map.current) return;
    const zoom = map.current.getZoom();
    const { size, fontSize } = getMarkerSizeForZoom(zoom);
    Object.entries(markerElements.current).forEach(([id, el]) => {
      if (selectedLocationRef.current === id) return;
      const icon = el.querySelector('.marker-icon') as HTMLElement;
      if (icon) {
        icon.style.width = size;
        icon.style.height = size;
        icon.style.fontSize = fontSize;
      }
    });
  };

  const getMapOffset = (): [number, number] => {
    if (isMobileRef.current) {
      // popup chiếm 58vh ở dưới → đẩy marker lên giữa vùng visible phía trên
      return [0, -Math.round(window.innerHeight * 0.29)];
    }
    // popup fixed right-6, rộng min(500, 100vw-2rem)
    // offset_x = -(popupWidth + 6) / 2 để marker nằm giữa vùng trống bên trái popup
    const popupWidth = Math.min(500, window.innerWidth - 32);
    return [-Math.round((popupWidth + 6) / 2), -140];
  };

  // Đóng popup nhưng giữ marker sáng — dùng cho nút X
  const closePopup = () => {
    setPopupOpen(false);
    setImagePreview(null);
  };

  // Xoá hoàn toàn selection — dùng khi click ra ngoài map
  const closeAll = () => {
    setSelectedLocation(null);
    setPopupOpen(false);
    setImagePreview(null);
  };

  const openPopup = (id: string) => {
    setSelectedLocation(id);
    setPopupOpen(true);
  };

  const navigateToLocation = (location: typeof locations[0]) => {
    setHoveredLocation(location.id);
    if (map.current) {
      map.current.flyTo({
        center: [location.lng, location.lat],
        zoom: 15,
        offset: getMapOffset(),
        speed: 1.4,
        curve: 1.2,
        essential: true,
      });
    }
    openPopup(location.id);
    if (isMobile) {
      setSidebarOpen(false);
    }
  };

  useEffect(() => {
    isMobileRef.current = isMobile;
    setSidebarOpen(!isMobile);
  }, [isMobile]);

  useEffect(() => {
    if (!mapContainer.current) return;

    // Initialize map
    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/streets-v12',
      center: [105.8325, 21.0365],
      zoom: 13.7,
      pitch: 0,
      bearing: 0,
    });

    // Add navigation controls
    map.current.addControl(new mapboxgl.NavigationControl(), 'top-right');

    // Create overlay container for markers
    const overlay = document.createElement('div');
    overlay.style.position = 'absolute';
    overlay.style.top = '0';
    overlay.style.left = '0';
    overlay.style.width = '100%';
    overlay.style.height = '100%';
    overlay.style.pointerEvents = 'none';
    overlay.style.overflow = 'hidden';
    mapContainer.current.appendChild(overlay);
    overlayContainer.current = overlay;

    // Easier-to-read marker visuals with circular frames by category
    const getCategoryMarkerVisual = (category: string): {
      icon: string;
      background: string;
      border: string;
    } => {
      switch (category) {
        case 'heritage':
          return { icon: '🏛️', background: '#fff8ea', border: '#b7791f' };
        case 'museum':
          return { icon: '🏛️', background: '#eef6ff', border: '#2b6cb0' };
        case 'temple':
          return { icon: '🏯', background: '#fff1f2', border: '#c53030' };
        case 'park':
          return { icon: '🌲', background: '#f0fff4', border: '#2f855a' };
        default:
          return { icon: '📍', background: '#ffffff', border: '#718096' };
      }
    };

    // Add markers for each location
    const initialZoom = map.current.getZoom();
    const { size: initSize, fontSize: initFontSize } = getMarkerSizeForZoom(initialZoom);

    locations.forEach(location => {
      const markerElement = document.createElement('div');
      const markerVisual = getCategoryMarkerVisual(location.category);
      markerElement.className = 'marker-wrapper cursor-pointer';
      markerElement.style.position = 'absolute';
      markerElement.style.transform = 'translate(-50%, -50%)';
      markerElement.style.pointerEvents = 'auto';
      markerElement.innerHTML = `
        <span
          class="marker-icon transition-all duration-200"
          style="
            width: ${initSize};
            height: ${initSize};
            border-radius: 9999px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: ${initFontSize};
            line-height: 1;
            user-select: none;
            background: ${markerVisual.background};
            border: 2px solid ${markerVisual.border};
            box-shadow: 0 4px 10px rgba(0, 0, 0, 0.22);
          "
        >
          ${markerVisual.icon}
        </span>
      `;

      const updateMarkerStyle = () => {
        const isSelected = selectedLocationRef.current === location.id;
        const markerIcon = markerElement.querySelector('.marker-icon') as HTMLElement;
        if (markerIcon) {
          if (isSelected) {
            const currentZoom = map.current?.getZoom() ?? 13.7;
            const { size: zoomSize, fontSize: zoomFs } = getMarkerSizeForZoom(currentZoom);
            markerElement.style.zIndex = '10';
            markerIcon.style.transform = 'scale(1.2)';
            markerIcon.style.width = zoomSize;
            markerIcon.style.height = zoomSize;
            markerIcon.style.fontSize = zoomFs;
            markerIcon.style.borderColor = '#fbbf24';
            markerIcon.style.borderWidth = '3px';
            markerIcon.style.boxShadow = '0 0 0 4px rgba(251, 191, 36, 0.42), 0 12px 24px rgba(0, 0, 0, 0.34)';
          } else {
            markerElement.style.zIndex = '1';
            markerIcon.style.transform = 'scale(1)';
            // restore kích thước theo zoom hiện tại
            if (map.current) {
              const { size, fontSize } = getMarkerSizeForZoom(map.current.getZoom());
              markerIcon.style.width = size;
              markerIcon.style.height = size;
              markerIcon.style.fontSize = fontSize;
            }
            markerIcon.style.borderColor = markerVisual.border;
            markerIcon.style.borderWidth = '2px';
            markerIcon.style.boxShadow = '0 4px 10px rgba(0, 0, 0, 0.22)';
          }
        }
      };

      markerElement.addEventListener('mouseenter', () => setHoveredLocation(location.id));
      markerElement.addEventListener('mouseleave', () => setHoveredLocation(null));
      markerElement.addEventListener('click', () => {
        setHoveredLocation(location.id);
        if (map.current) {
          map.current.flyTo({
            center: [location.lng, location.lat],
            zoom: 15,
            offset: getMapOffset(),
            speed: 1.4,
            curve: 1.2,
            essential: true,
          });
        }
        openPopup(location.id);
        if (isMobileRef.current) {
          setSidebarOpen(false);
        }
        updateMarkerStyle();
      });

      // Store update function for later
      markerUpdateFunctions.current[location.id] = updateMarkerStyle;

      overlay.appendChild(markerElement);
      markerElements.current[location.id] = markerElement;
    });

    // Update marker positions when map moves or zooms
    const handleMapMove = () => {
      updateMarkerPositions();
    };
    const handleMapZoom = () => {
      updateMarkerPositions();
      updateMarkerSizes();
    };

    map.current.on('move', handleMapMove);
    map.current.on('zoom', handleMapZoom);

    // Initial position + size update
    updateMarkerPositions();
    updateMarkerSizes();

    // Click ngoài marker → xoá selection hoàn toàn
    const handleMapClick = (event: mapboxgl.MapMouseEvent) => {
      const target = event.originalEvent?.target as HTMLElement | null;
      if (target?.closest('.marker-wrapper')) return;
      closeAll();
    };
    map.current.on('click', handleMapClick);

    return () => {
      map.current?.off('click', handleMapClick);
      map.current?.off('move', handleMapMove);
      map.current?.off('zoom', handleMapZoom);
      Object.values(markerElements.current).forEach(m => m.remove());
      markerElements.current = {};
      map.current?.remove();
    };
  }, []);

  // Keep ref in sync with state
  useEffect(() => {
    selectedLocationRef.current = selectedLocation;
  }, [selectedLocation]);

  useEffect(() => {
    const locationId = searchParams.get('location');
    if (!locationId) return;

    const location = locations.find(loc => loc.id === locationId);
    if (!location) return;

    setHoveredLocation(location.id);
    if (map.current) {
      map.current.flyTo({
        center: [location.lng, location.lat],
        zoom: 15,
        offset: getMapOffset(),
        speed: 1.4,
        curve: 1.2,
        essential: true,
      });
    }
    openPopup(location.id);
    if (isMobileRef.current) {
      setSidebarOpen(false);
    }
  }, [searchParams]);

  // Update marker styles when selectedLocation changes
  useEffect(() => {
    locations.forEach(location => {
      const updateFn = markerUpdateFunctions.current[location.id];
      if (updateFn) {
        updateFn();
      }
    });
  }, [selectedLocation]);

  useEffect(() => {
    if (!imagePreview) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closePopup();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [imagePreview]);

  const selectedLocationData = locations.find(loc => loc.id === selectedLocation);
  const detailParagraphs = selectedLocationData?.details
    ? selectedLocationData.details
        .split(/\n\s*\n/)
        .map(paragraph => paragraph.trim())
        .filter(Boolean)
    : [];
  const popupImages = selectedLocationData
    ? selectedLocationData.images && selectedLocationData.images.length > 0
      ? enrichDisplayLocation(selectedLocationData).images
      : popupGalleryByCategory[selectedLocationData.category]
    : [];

  return (
    <div className="relative w-full h-[100dvh] overflow-hidden bg-background">
      {isMobile && sidebarOpen && (
        <button
          type="button"
          className="fixed inset-0 z-30 bg-black/40"
          onClick={() => setSidebarOpen(false)}
          aria-label="Đóng danh sách địa điểm"
        />
      )}

      {/* Sidebar */}
      <div className={`fixed left-0 top-0 z-40 h-screen flex flex-col bg-card border-r transition-transform duration-300 overflow-hidden ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      } ${isMobile ? 'w-[86vw] max-w-sm' : 'w-80'}`}>
        {/* Sidebar Header */}
        <div className="sticky top-0 bg-background/95 backdrop-blur border-b p-4 z-10 pt-20">
          {/* Search */}
          <div className="relative mb-3">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Tìm kiếm..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 text-sm"
            />
          </div>

          {/* Category Filter */}
          <div className="flex flex-nowrap gap-2 pt-2 overflow-x-auto pb-2 [-webkit-overflow-scrolling:touch]">
            {categories.map((cat) => {
              const IconComponent = cat.icon;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`category-chip flex items-center gap-2 flex-shrink-0 whitespace-nowrap ${activeCategory === cat.id ? 'active' : ''}`}
                >
                  {IconComponent && <IconComponent className="w-4 h-4" />}
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Location List */}
        <div className="flex-1 overflow-y-auto">
          {filteredLocations.length > 0 ? (
            <div className="p-4 space-y-2">
              {filteredLocations.map(location => {
                const displayLoc = enrichDisplayLocation(location);
                return (
                <button
                  key={location.id}
                  onClick={() => navigateToLocation(location)}
                  className={`w-full text-left p-3 rounded-lg border transition-all ${
                    selectedLocation === location.id
                      ? 'bg-primary text-primary-foreground border-primary'
                      : hoveredLocation === location.id
                        ? 'bg-primary/10 border-primary'
                        : 'bg-background border-border hover:border-primary'
                  }`}
                  onMouseEnter={() => setHoveredLocation(location.id)}
                  onMouseLeave={() => setHoveredLocation(null)}
                >
                  <div className="flex items-start gap-2 mb-1">
                    <img src={displayLoc.image} alt={location.name} className="w-12 h-12 rounded-md object-cover flex-shrink-0" />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                        <h3 className="font-semibold text-sm line-clamp-2">{location.name}</h3>
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">{displayLoc.displayCategory}</div>
                    </div>
                  </div>
                  <p className={`text-xs line-clamp-1 ml-6 ${
                    selectedLocation === location.id
                      ? 'text-primary-foreground/70'
                      : 'text-muted-foreground'
                  }`}>
                    {location.description}
                  </p>
                </button>
                );
              })}
            </div>
          ) : (
            <div className="p-4 text-center text-muted-foreground text-sm">
              Không tìm thấy địa điểm nào
            </div>
          )}
        </div>
      </div>

      {/* Main Map Area */}
      <div className={`transition-all duration-300 h-full ${!isMobile && sidebarOpen ? 'md:ml-80' : 'md:ml-0'}`}>
        {/* Header */}
        <div className="absolute top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur border-b">
          <div className="max-w-full mx-auto px-3 sm:px-6 py-3 sm:py-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 min-w-0">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setSidebarOpen((v) => !v)}
                className="h-8 w-8 sm:h-9 sm:w-9"
              >
                {sidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
                <span className="sr-only">
                  {sidebarOpen ? 'Ẩn danh sách địa điểm' : 'Mở danh sách địa điểm'}
                </span>
              </Button>
              <h1 className="text-base sm:text-lg font-semibold text-foreground truncate">Bản đồ Hà Nội</h1>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/')}
              className="gap-1.5 sm:gap-2 shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              Quay lại
            </Button>
          </div>
        </div>

        {/* Map Container */}
        <div className="h-full relative mt-14 sm:mt-16">
          <div ref={mapContainer} className="absolute inset-0" />

          {/* Popup Modal - Vintage Style */}
          {selectedLocationData && popupOpen && (() => {
            const compactPopup = isMobile;

            return (
              <div
                className={`fixed z-50 pointer-events-auto ${compactPopup ? 'left-1/2 bottom-3 -translate-x-1/2' : 'right-6 top-24'}`}
                style={{
                  width: compactPopup ? 'calc(100vw - 1rem)' : 'min(500px, calc(100vw - 2rem))',
                  height: compactPopup ? '58vh' : 'auto',
                  maxHeight: compactPopup ? '58vh' : 'calc(100vh - 6.5rem)',
                }}
                onClick={(e) => e.stopPropagation()}
              >

                <div
                  className="relative p-0"
                  style={{
                    background: 'linear-gradient(135deg, #f5e6d3 0%, #e8d4b8 100%)',
                    border: '3px solid #8b7355',
                    boxShadow: '0 8px 16px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.5)',
                    borderRadius: '8px',
                    width: '100%',
                    height: compactPopup ? '100%' : 'auto',
                    maxHeight: compactPopup ? '100%' : 'calc(100vh - 6.5rem)',
                    overflowY: compactPopup ? ('scroll' as const) : ('auto' as const),
                    overflowX: 'hidden' as const,
                    WebkitOverflowScrolling: 'touch',
                    overscrollBehavior: 'contain',
                    touchAction: 'pan-y',
                  }}
                >
                  {/* Decorative corners */}
                  <div
                    style={{
                      position: 'absolute',
                      top: '-8px',
                      left: '-8px',
                      width: '16px',
                      height: '16px',
                      border: '2px solid #8b7355',
                      borderRight: 'none',
                      borderBottom: 'none',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      top: '-8px',
                      right: '-8px',
                      width: '16px',
                      height: '16px',
                      border: '2px solid #8b7355',
                      borderLeft: 'none',
                      borderBottom: 'none',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      bottom: '-8px',
                      left: '-8px',
                      width: '16px',
                      height: '16px',
                      border: '2px solid #8b7355',
                      borderRight: 'none',
                      borderTop: 'none',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      bottom: '-8px',
                      right: '-8px',
                      width: '16px',
                      height: '16px',
                      border: '2px solid #8b7355',
                      borderLeft: 'none',
                      borderTop: 'none',
                    }}
                  />
                  <button
                    type="button"
                    onClick={closePopup}
                    className="absolute right-2 top-2 z-10 h-6 w-6 rounded-full border border-[#8b7355]/60 bg-[#f5e6d3] text-[11px] font-semibold text-[#5a3e3e]"
                    aria-label="Đóng thông tin địa điểm"
                  >
                    x
                  </button>

                  <div
                    className="p-4 sm:p-5"
                    style={{
                      display: 'flex',
                      flexDirection: compactPopup ? ('column' as const) : ('row' as const),
                      gap: '12px',
                      borderTop: '2px dashed #8b7355',
                      borderBottom: '2px dashed #8b7355',
                    }}
                  >
                    <div style={{ flex: compactPopup ? '1 1 auto' : '1 1 50%', minWidth: '0' }}>
                      <div style={{ textAlign: 'center', marginBottom: '8px', color: '#8b7355', fontSize: '12px', letterSpacing: '2px' }}>
                        ✦ ✦ ✦
                      </div>
                      <h3
                        className="font-bold text-base mb-3"
                        style={{
                          color: '#3d1f1f',
                          textShadow: '1px 1px 0 rgba(255,255,255,0.5)',
                          textAlign: 'center',
                          borderBottom: '1px dashed #8b7355',
                          paddingBottom: '8px',
                        }}
                      >
                        {selectedLocationData.name}
                      </h3>
                      <p className="text-xs mb-3" style={{ color: '#5a3e3e', lineHeight: '1.6' }}>
                        {selectedLocationData.description}
                      </p>

                      {popupImages.length > 0 && (
                        <div
                          style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                            gap: '6px',
                            marginBottom: '10px',
                          }}
                        >
                          {popupImages.slice(0, 3).map((imageSrc, index) => (
                            <button
                              type="button"
                              key={`${selectedLocationData.id}-image-${index}`}
                              onClick={() =>
                                setImagePreview({
                                  src: imageSrc,
                                  alt: `${selectedLocationData.name} - ảnh ${index + 1}`,
                                })
                              }
                              style={{
                                border: '1px solid #8b7355',
                                borderRadius: '4px',
                                overflow: 'hidden',
                                background: 'rgba(255,255,255,0.25)',
                                padding: '0',
                                cursor: 'zoom-in',
                              }}
                            >
                              <img
                                src={imageSrc}
                                alt={`${selectedLocationData.name} - ảnh ${index + 1}`}
                                loading="lazy"
                                style={{
                                  width: '100%',
                                  height: compactPopup ? '72px' : '56px',
                                  objectFit: 'cover',
                                  display: 'block',
                                }}
                              />
                            </button>
                          ))}
                        </div>
                      )}

                      {selectedLocationData.address && (
                        <div style={{ color: '#5a3e3e', fontSize: '11px', marginBottom: '8px', paddingLeft: '12px', borderLeft: '2px solid #8b7355' }}>
                          <strong style={{ color: '#3d1f1f' }}>📍 Địa chỉ:</strong>
                          <br />
                          {selectedLocationData.address}
                        </div>
                      )}
                      {selectedLocationData.fee && (
                        <div style={{ color: '#5a3e3e', fontSize: '11px', marginBottom: '8px' }}>
                          <strong style={{ color: '#3d1f1f' }}>💰 Giá vé:</strong> {selectedLocationData.fee}
                        </div>
                      )}
                      {selectedLocationData.hours && (
                        <div style={{ color: '#5a3e3e', fontSize: '11px', marginBottom: '8px', padding: '8px', background: 'rgba(139, 115, 85, 0.1)', borderLeft: '2px solid #8b7355' }}>
                          <strong style={{ color: '#3d1f1f' }}>⏰ Giờ mở cửa:</strong>
                          <br />
                          {selectedLocationData.hours}
                        </div>
                      )}
                    </div>
                    {detailParagraphs.length > 0 && (
                      <div style={{ flex: compactPopup ? '1 1 auto' : '1 1 50%', minWidth: '0' }}>
                        <div className="text-xs" style={{ marginTop: compactPopup ? '0' : '10px', padding: '10px', lineHeight: '1.7', borderRadius: '6px', background: 'rgba(255,255,255,0.22)' }}>
                          <div
                            style={{
                              color: '#3d1f1f',
                              fontWeight: 700,
                              marginBottom: '8px',
                              borderBottom: '1px dashed #8b7355',
                              paddingBottom: '6px',
                            }}
                          >
                            Chi tiết
                          </div>
                          {detailParagraphs.map((paragraph, index) => (
                            <p
                              key={`${selectedLocationData.id}-detail-${index}`}
                              style={{
                                marginBottom: index === detailParagraphs.length - 1 ? '0' : '12px',
                                color: '#5a3e3e',
                                whiteSpace: 'pre-line',
                              }}
                            >
                              {paragraph}
                            </p>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                  <div style={{ textAlign: 'center', marginTop: '8px', color: '#8b7355', fontSize: '12px', letterSpacing: '2px', paddingBottom: '8px' }}>
                    ✦ ✦ ✦
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      </div>

      {imagePreview && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4"
          onClick={() => setImagePreview(null)}
        >
          <div
            className="relative w-full max-w-4xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setImagePreview(null)}
              className="absolute top-2 right-2 md:-top-12 md:right-0 rounded-md border border-white/40 bg-black/50 px-3 py-1 text-sm text-white hover:bg-black/70"
              aria-label="Đóng xem ảnh"
            >
              <span className="inline-flex items-center gap-1">
                <X className="h-4 w-4" />
                Đóng
              </span>
            </button>

            <img
              src={imagePreview.src}
              alt={imagePreview.alt}
              style={{
                width: '100%',
                maxHeight: '80vh',
                objectFit: 'contain',
                borderRadius: '10px',
                border: '2px solid rgba(255,255,255,0.5)',
                boxShadow: '0 12px 30px rgba(0, 0, 0, 0.45)',
                background: 'rgba(0, 0, 0, 0.25)',
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Map;
