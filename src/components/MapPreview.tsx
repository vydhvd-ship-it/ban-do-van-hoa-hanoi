import { useEffect, useMemo, useRef, useState } from 'react';
import { MapPin } from 'lucide-react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { locations, orderedLocations, enrichDisplayLocation, DEFAULT_SHOW_COUNT } from '../data/locations';

// Mapbox Access Token
mapboxgl.accessToken =
  'pk.eyJ1IjoiaHV5Z3QiLCJhIjoiY21ubnptcHQzMjFqYjJ3cHM2M2FyYnJydyJ9.RCx7Z6cOH_HsRboyj8litQ';

const MapPreview = () => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const overlayContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const markerElements = useRef<Record<string, HTMLDivElement>>({});
  const markerUpdateFunctions = useRef<Record<string, () => void>>({});
  const selectedLocationRef = useRef<string | null>(null);
  const [hoveredLocation, setHoveredLocation] = useState<string | null>(null);
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
  const [popupPosition, setPopupPosition] = useState<{ x: number; y: number } | null>(null);
  const [showAllList, setShowAllList] = useState(false);

  const ordered = useMemo(() => orderedLocations(locations), []);
  const listToShow = useMemo(
    () => (showAllList ? ordered : ordered.slice(0, DEFAULT_SHOW_COUNT)),
    [ordered, showAllList],
  );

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

  const closeAllPopups = () => {
    setSelectedLocation(null);
    setPopupPosition(null);
  };

  const openPopup = (id: string, position?: { x: number; y: number }) => {
    setSelectedLocation(id);
    if (position) {
      setPopupPosition(position);
    }
  };

  useEffect(() => {
    selectedLocationRef.current = selectedLocation;
  }, [selectedLocation]);

  useEffect(() => {
    locations.forEach((location) => {
      markerUpdateFunctions.current[location.id]?.();
    });
  }, [selectedLocation]);

  useEffect(() => {
    if (!mapContainer.current) return;

    // Initialize map
    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/streets-v12',
      center: [105.8325, 21.0365], // Trung tâm cụm di tích Ba Đình
      zoom: 13.7,
      pitch: 0,
      bearing: 0,
    });

    // Allow popup to overflow rounded container while keeping rounded map corners
    const container = map.current.getContainer();
    container.style.borderRadius = '16px';
    const canvas = map.current.getCanvas();
    canvas.style.borderRadius = '16px';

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
    overlay.style.borderRadius = '16px';
    overlay.style.overflow = 'hidden';
    mapContainer.current.appendChild(overlay);
    overlayContainer.current = overlay;

    // Add markers for each location
    locations.forEach(location => {
      const markerElement = document.createElement('div');
      const markerVisualBorder = 'hsl(var(--primary))';
      markerElement.className = 'marker-wrapper cursor-pointer';
      markerElement.style.position = 'absolute';
      markerElement.style.transform = 'translate(-50%, -100%)';
      markerElement.style.pointerEvents = 'auto';
      markerElement.innerHTML = `
        <span
          class="marker-icon transition-all duration-200"
          style="
            width: 32px;
            height: 40px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            border-radius: 9999px;
            background: transparent;
            border: 0;
            box-shadow: none;
          "
        >
          <svg width="32" height="40" viewBox="0 0 32 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M16 0C8.268 0 2 6.268 2 14c0 10 14 26 14 26s14-16 14-26c0-7.732-6.268-14-14-14z" fill="hsl(var(--primary))"/>
            <circle cx="16" cy="14" r="5" fill="white"/>
          </svg>
        </span>
      `;

      const updateMarkerStyle = () => {
        const markerIcon = markerElement.querySelector('.marker-icon') as HTMLElement | null;
        if (!markerIcon) return;

        const isSelected = selectedLocationRef.current === location.id;

        if (isSelected) {
          markerIcon.style.transform = 'scale(1.12)';
          markerIcon.style.borderColor = '#f59e0b';
          markerIcon.style.border = '3px solid #f59e0b';
          markerIcon.style.boxShadow = '0 0 0 4px rgba(245, 158, 11, 0.36), 0 10px 24px rgba(0, 0, 0, 0.34)';
          markerIcon.style.zIndex = '3';
        } else {
          markerIcon.style.transform = 'scale(1)';
          markerIcon.style.borderColor = 'transparent';
          markerIcon.style.border = '0';
          markerIcon.style.boxShadow = 'none';
          markerIcon.style.zIndex = '1';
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
            offset: (mapContainer.current?.getBoundingClientRect().width ?? 800) < 540 ? [0, -100] : [0, -140],
            speed: 1.4,
            curve: 1.2,
            essential: true,
          });
        }
        // Get marker position
        const left = parseFloat(markerElement.style.left) || 0;
        const top = parseFloat(markerElement.style.top) || 0;
        openPopup(location.id, { x: left, y: top });
      });

      markerUpdateFunctions.current[location.id] = updateMarkerStyle;

      overlay.appendChild(markerElement);
      markerElements.current[location.id] = markerElement;
    });

    // Update marker positions when map moves or zooms
    const handleMapMove = () => {
      updateMarkerPositions();
    };

    map.current.on('move', handleMapMove);
    map.current.on('zoom', handleMapMove);

    // Initial position update
    updateMarkerPositions();

    // Close any open popup when clicking outside markers
    const handleMapClick = (event: mapboxgl.MapMouseEvent) => {
      const target = event.originalEvent?.target as HTMLElement | null;
      if (target?.closest('.marker-wrapper')) return;
      closeAllPopups();
    };
    map.current.on('click', handleMapClick);

    return () => {
      map.current?.off('click', handleMapClick);
      map.current?.off('move', handleMapMove);
      map.current?.off('zoom', handleMapMove);
      Object.values(markerElements.current).forEach(m => m.remove());
      markerElements.current = {};
      map.current?.remove();
    };
  }, []);

  useEffect(() => {
    const handleDocumentClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;
      if (target.closest('[data-location-card]')) return;
      if (target.closest('.marker-wrapper')) return;
      if (mapContainer.current && mapContainer.current.contains(target)) return;
      closeAllPopups();
    };
    document.addEventListener('click', handleDocumentClick);
    return () => document.removeEventListener('click', handleDocumentClick);
  }, []);

  return (
    <section id="map" className="py-16 md:py-20 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto">
      <div className="text-center mb-10 md:mb-12">
        <p className="text-primary font-medium text-sm tracking-widest uppercase mb-3">
          Bản đồ tương tác
        </p>
        <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4">
          Hà Nội trên bản đồ
        </h2>
        <p className="text-muted-foreground text-sm sm:text-base max-w-xl mx-auto">
          Chạm vào từng điểm để khám phá câu chuyện, hình ảnh và thông tin chi tiết về nội thành Hà
          Nội. Zoom bằng con lăn chuột để xem chi tiết hơn.
        </p>
      </div>

      <div className="relative w-full h-[480px] sm:h-[440px] md:h-[520px] rounded-2xl shadow-card border border-border overflow-hidden">
        <div ref={mapContainer} className="relative w-full h-full rounded-2xl">
          {/* Popup Modal */}
          {selectedLocation && locations.find(loc => loc.id === selectedLocation) && (() => {
            const location = locations.find(loc => loc.id === selectedLocation)!;
            const detailText = location.details ? location.details.replace(/\n/g, ' ') : '';

            const mapWidth = mapContainer.current?.getBoundingClientRect().width ?? 800;
            const isMobileLayout = mapWidth < 540;

            // Mobile: fixed bottom panel so marker stays visible above
            if (isMobileLayout) {
              return (
                <div
                  className="absolute z-50 pointer-events-auto bottom-2 left-2 right-2"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div
                    className="relative"
                    style={{
                      background: 'linear-gradient(135deg, #f5e6d3 0%, #e8d4b8 100%)',
                      border: '3px solid #8b7355',
                      boxShadow: '0 -4px 16px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.5)',
                      borderRadius: '10px',
                      maxHeight: '195px',
                      overflowY: 'auto' as const,
                      overflowX: 'hidden' as const,
                      WebkitOverflowScrolling: 'touch',
                    }}
                  >
                    <button
                      type="button"
                      onClick={closeAllPopups}
                      className="absolute right-2 top-2 z-10 h-6 w-6 rounded-full border border-[#8b7355]/60 bg-[#f5e6d3] text-[11px] font-semibold text-[#5a3e3e]"
                      aria-label="Đóng thông tin địa điểm"
                    >
                      x
                    </button>
                    <div className="p-3 flex gap-3" style={{ borderTop: '2px dashed #8b7355' }}>
                      <img
                        src={enrichDisplayLocation(location).image}
                        alt={location.name}
                        style={{ width: '72px', height: '72px', objectFit: 'cover', borderRadius: '6px', flexShrink: 0, border: '1px solid #8b7355' }}
                      />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <h3 className="font-bold text-sm mb-1" style={{ color: '#3d1f1f' }}>
                          {location.name}
                        </h3>
                        <p className="text-xs mb-2" style={{ color: '#5a3e3e', lineHeight: '1.5' }}>
                          {location.description}
                        </p>
                        {location.address && (
                          <div style={{ color: '#5a3e3e', fontSize: '11px', paddingLeft: '8px', borderLeft: '2px solid #8b7355' }}>
                            📍 {location.address}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            }

            // Desktop: float near marker
            if (!popupPosition) return null;
            let popupX = popupPosition.x;
            let popupY = popupPosition.y - 60;
            const popupWidth = Math.min(420, Math.max(280, mapWidth - 24));
            const popupHeight = 300;

            if (mapContainer.current) {
              const mapRect = mapContainer.current.getBoundingClientRect();
              if (popupX + popupWidth / 2 > mapRect.width) popupX = mapRect.width - popupWidth / 2 - 10;
              if (popupX - popupWidth / 2 < 0) popupX = popupWidth / 2 + 10;
              if (popupY < 10) popupY = popupPosition.y + 60;
              if (popupY + popupHeight > mapRect.height) popupY = mapRect.height - popupHeight - 10;
            }

            return (
              <div
                className="absolute z-50 pointer-events-auto"
                style={{ left: `${popupX}px`, top: `${popupY}px`, transform: 'translate(-50%, 0)' }}
                onClick={(e) => e.stopPropagation()}
              >
                <div
                  className="relative p-0"
                  style={{
                    background: 'linear-gradient(135deg, #f5e6d3 0%, #e8d4b8 100%)',
                    border: '3px solid #8b7355',
                    boxShadow: '0 8px 16px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.5)',
                    borderRadius: '8px',
                    width: `${popupWidth}px`,
                    maxHeight: `${popupHeight}px`,
                    overflowY: 'auto' as const,
                    overflowX: 'hidden' as const,
                  }}
                >
                  {/* Decorative corners */}
                  {[['top','-8px','left','-8px','borderRight','borderBottom'],['top','-8px','right','-8px','borderLeft','borderBottom'],['bottom','-8px','left','-8px','borderRight','borderTop'],['bottom','-8px','right','-8px','borderLeft','borderTop']].map(([v1,o1,v2,o2,hide1,hide2], i) => (
                    <div key={i} style={{ position: 'absolute', [v1]: o1, [v2]: o2, width: '16px', height: '16px', border: '2px solid #8b7355', [hide1]: 'none', [hide2]: 'none' }} />
                  ))}
                  <button
                    type="button"
                    onClick={closeAllPopups}
                    className="absolute right-2 top-2 z-10 h-6 w-6 rounded-full border border-[#8b7355]/60 bg-[#f5e6d3] text-[11px] font-semibold text-[#5a3e3e]"
                    aria-label="Đóng thông tin địa điểm"
                  >
                    x
                  </button>
                  <div className="p-4 sm:p-5 flex gap-3" style={{ borderTop: '2px dashed #8b7355', borderBottom: '2px dashed #8b7355' }}>
                    <div style={{ flex: '1 1 40%', minWidth: '0' }}>
                      <div style={{ width: '100%', height: '180px', overflow: 'hidden', borderRadius: '6px', marginBottom: '8px' }}>
                        <img
                          src={enrichDisplayLocation(location).image}
                          alt={location.name}
                          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                        />
                      </div>
                      <div style={{ textAlign: 'center', marginBottom: '6px', color: '#8b7355', fontSize: '12px', letterSpacing: '2px' }}>✦ ✦ ✦</div>
                      <h3 className="font-bold text-base mb-2" style={{ color: '#3d1f1f', textAlign: 'center', borderBottom: '1px dashed #8b7355', paddingBottom: '6px' }}>
                        {location.name}
                      </h3>
                      <p className="text-xs mb-2" style={{ color: '#5a3e3e', lineHeight: '1.6' }}>{location.description}</p>
                      {location.address && (
                        <div style={{ color: '#5a3e3e', fontSize: '11px', paddingLeft: '12px', borderLeft: '2px solid #8b7355' }}>
                          <strong style={{ color: '#3d1f1f' }}>📍 Địa chỉ:</strong><br />{location.address}
                        </div>
                      )}
                    </div>
                    {detailText && (
                      <div style={{ flex: '1 1 60%', minWidth: '0' }}>
                        <div className="text-xs" style={{ marginTop: '10px', padding: '10px', lineHeight: '1.5', borderRadius: '6px' }}>
                          <span style={{ fontStyle: 'italic' }}>&quot;{detailText}&quot;</span>
                        </div>
                      </div>
                    )}
                  </div>
                  <div style={{ textAlign: 'center', marginTop: '8px', color: '#8b7355', fontSize: '12px', letterSpacing: '2px', paddingBottom: '8px' }}>✦ ✦ ✦</div>
                </div>
              </div>
            );
          })()}
        </div>
      </div>

      {/* Location list */}
      <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4">
        {listToShow.map(location => {
          const displayLoc = enrichDisplayLocation(location);
          return (
            <div
              key={location.id}
              data-location-card
              className={`p-3 sm:p-4 rounded-lg border cursor-pointer transition-all ${
                hoveredLocation === location.id
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'bg-card border-border hover:border-primary'
              }`}
              onMouseEnter={() => setHoveredLocation(location.id)}
              onMouseLeave={() => setHoveredLocation(null)}
              onClick={() => {
                setHoveredLocation(location.id);
                if (map.current) {
                  map.current.flyTo({
                    center: [location.lng, location.lat],
                    zoom: 15,
                    offset: (mapContainer.current?.getBoundingClientRect().width ?? 800) < 540 ? [0, -100] : [0, -140],
                    speed: 1.4,
                    curve: 1.2,
                    essential: true,
                  });
                }
                // Get marker position
                const markerEl = markerElements.current[location.id];
                if (markerEl) {
                  const left = parseFloat(markerEl.style.left) || 0;
                  const top = parseFloat(markerEl.style.top) || 0;
                  openPopup(location.id, { x: left, y: top });
                } else {
                  openPopup(location.id);
                }
              }}
            >
              <div className="flex items-start gap-2 mb-2">
                <img src={displayLoc.image} alt={location.name} className="w-12 h-12 rounded-md object-cover flex-shrink-0" />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                    <h3 className="font-semibold text-sm sm:text-base line-clamp-2">{location.name}</h3>
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">{displayLoc.displayCategory}</div>
                </div>
              </div>
              <p
                className={`text-xs line-clamp-2 transition-colors ${
                  hoveredLocation === location.id
                    ? 'text-primary-foreground/90'
                    : 'text-muted-foreground'
                }`}
              >
                {location.description}
              </p>
            </div>
          );
        })}
      </div>

      <div className="flex justify-center mt-6">
        <button
          type="button"
          onClick={() => setShowAllList(v => !v)}
          className="px-4 py-2 rounded-full border border-border text-sm font-medium text-foreground hover:border-primary hover:text-primary transition-colors relative z-30"
        >
          {showAllList ? 'Thu gọn' : 'Xem thêm địa điểm'}
        </button>
      </div>
    </section>
  );
};

export default MapPreview;
