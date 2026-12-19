import React, { useEffect, useMemo, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMapView,
  Pin,
  useAdvancedMarkerRef,
  useMap,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin, Navigation, Search } from 'lucide-react';
import { MAP_LOCATIONS, MapLocationItem } from '../data/villageData';

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

interface MapCameraControllerProps {
  selected: MapLocationItem;
}

const MapCameraController: React.FC<MapCameraControllerProps> = ({ selected }) => {
  const map = useMap();
  useEffect(() => {
    if (!map) return;
    map.panTo({ lat: selected.lat, lng: selected.lng });
    map.setZoom(selected.isPrimary ? 16 : 17);
  }, [map, selected.id, selected.lat, selected.lng, selected.isPrimary]);
  return null;
};

interface MarkerItemProps {
  location: MapLocationItem;
  isSelected: boolean;
  onSelect: (loc: MapLocationItem) => void;
  onCloseInfo: () => void;
  infoOpen: boolean;
}

const VillageMarkerWithInfo: React.FC<MarkerItemProps> = ({
  location,
  isSelected,
  onSelect,
  onCloseInfo,
  infoOpen,
}) => {
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={{ lat: location.lat, lng: location.lng }}
        title={location.title}
        zIndex={isSelected ? 20 : location.isPrimary ? 15 : 10}
        onClick={() => onSelect(location)}
      >
        <Pin
          background={location.pinColor}
          borderColor={location.borderColor}
          glyphColor={location.glyphColor}
          scale={location.isPrimary ? 1.35 : isSelected ? 1.25 : 1.05}
        />
      </AdvancedMarker>
      {infoOpen && marker && (
        <InfoWindow anchor={marker} maxWidth={260} onCloseClick={onCloseInfo}>
          <div className="text-[#12231B] p-1 space-y-1.5">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-[#7F5D17]">
              {location.category}
            </p>
            <h4 className="font-serif text-base font-semibold leading-snug text-[#0F3B2A]">
              {location.title}
            </h4>
            <p className="text-xs text-[#3D5247] leading-relaxed">{location.subtitle}</p>
            <p className="text-[11px] font-mono tabular-nums text-[#5A6F63]">
              {location.coordinatesText}
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={location.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-[#0F4C36] underline"
              >
                Open Map
              </a>
              <a
                href={location.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-[#7F5D17] underline"
              >
                Directions
              </a>
            </div>
          </div>
        </InfoWindow>
      )}
    </>
  );
};

export const VillageMap: React.FC = () => {
  const [selectedId, setSelectedId] = useState<MapLocationItem['id']>('village');
  const [openInfoId, setOpenInfoId] = useState<MapLocationItem['id'] | null>('village');
  const [searchQuery, setSearchQuery] = useState('');
  const [mapQuotaFailed, setMapQuotaFailed] = useState(false);

  useEffect(() => {
    const onQuota = () => setMapQuotaFailed(true);
    window.addEventListener('gmp-quota-exceeded', onQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuota);
  }, []);

  const filteredLocations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return MAP_LOCATIONS;
    return MAP_LOCATIONS.filter(
      (loc) =>
        loc.title.toLowerCase().includes(q) ||
        loc.shortLabel.toLowerCase().includes(q) ||
        loc.category.toLowerCase().includes(q) ||
        loc.subtitle.toLowerCase().includes(q) ||
        loc.coordinatesText.includes(q)
    );
  }, [searchQuery]);

  const selectedLocation =
    MAP_LOCATIONS.find((l) => l.id === selectedId) ?? MAP_LOCATIONS[0];

  const handleSelect = (loc: MapLocationItem) => {
    setSelectedId(loc.id);
    setOpenInfoId(loc.id);
  };

  const hasValidApiKey = Boolean(MAPS_API_KEY && MAPS_API_KEY.trim().length > 0 && !mapQuotaFailed);

  return (
    <section id="maps" className="py-20 lg:py-24 bg-[#FAFBF9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold tracking-wider text-[#7F5D17] mb-2">
            Location &amp; Verified Coordinates · District Badin, Sindh
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0F3B2A] leading-tight">
            Find Goth Chakar Khan Panhwar
          </h2>
          <p className="mt-3 text-base text-[#3D5247] leading-relaxed">
            Explore the main village location alongside individual coordinates for the completed
            hospital building, school, and mosque.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Panel: Search & Location List */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="relative">
              <Search
                className="w-4 h-4 text-[#5A6F63] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search village, hospital, school, or mosque..."
                aria-label="Search village locations"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#DCE5DE] text-sm text-[#12231B] placeholder:text-[#6D8075] focus:outline-none focus:ring-2 focus:ring-[#0F4C36]"
              />
            </div>

            <div className="space-y-3 flex-1">
              {filteredLocations.length === 0 ? (
                <div className="rounded-xl bg-white border border-[#DCE5DE] p-6 text-center text-sm text-[#5A6F63]">
                  No locations matched &ldquo;{searchQuery}&rdquo;.
                </div>
              ) : (
                filteredLocations.map((loc) => {
                  const isActive = loc.id === selectedLocation.id;
                  return (
                    <div
                      key={loc.id}
                      className={`rounded-xl border p-4 transition-colors ${
                        isActive
                          ? 'bg-[#0F4C36] border-[#0F4C36] text-white'
                          : 'bg-white border-[#DCE5DE] text-[#12231B] hover:border-[#0F4C36]/40'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => handleSelect(loc)}
                        className="w-full text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C19436] rounded"
                      >
                        <div className="flex items-center gap-2 text-xs mb-1">
                          <span
                            className="w-2.5 h-2.5 rounded-full shrink-0 border border-white/50"
                            style={{ backgroundColor: loc.pinColor }}
                            aria-hidden="true"
                          />
                          <span
                            className={
                              isActive ? 'text-[#E0C37F] font-semibold' : 'text-[#7F5D17] font-semibold'
                            }
                          >
                            {loc.category}
                          </span>
                          <span aria-hidden="true" className={isActive ? 'text-white/50' : 'text-[#8FA096]'}>
                            ·
                          </span>
                          <span
                            className={`font-mono text-[11px] tabular-nums ${
                              isActive ? 'text-white/80' : 'text-[#5A6F63]'
                            }`}
                          >
                            {loc.coordinatesText}
                          </span>
                        </div>
                        <h3
                          className={`font-serif text-lg font-semibold leading-snug ${
                            isActive ? 'text-white' : 'text-[#0F3B2A]'
                          }`}
                        >
                          {loc.title}
                        </h3>
                        <p
                          className={`text-xs mt-1 leading-relaxed ${
                            isActive ? 'text-white/80' : 'text-[#3D5247]'
                          }`}
                        >
                          {loc.subtitle}
                        </p>
                      </button>

                      <div
                        className={`mt-3 pt-2.5 border-t flex flex-wrap items-center gap-4 text-xs font-medium ${
                          isActive ? 'border-white/15' : 'border-[#EDF2EE]'
                        }`}
                      >
                        <a
                          href={loc.mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1 hover:underline ${
                            isActive ? 'text-[#E0C37F]' : 'text-[#0F4C36]'
                          }`}
                        >
                          <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Open in Google Maps</span>
                          <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        </a>
                        <a
                          href={loc.directionsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1 hover:underline ${
                            isActive ? 'text-white' : 'text-[#7F5D17]'
                          }`}
                        >
                          <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Get Directions</span>
                        </a>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Right Panel: Interactive Google Map (with graceful static iframe fallback) */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="rounded-2xl overflow-hidden border border-[#DCE5DE] bg-[#E7F0EB] h-[440px] lg:h-full lg:min-h-[520px] w-full relative">
              {hasValidApiKey ? (
                <APIProvider apiKey={MAPS_API_KEY!} language="en" region="PK" libraries={['marker']}>
                  <GoogleMapView
                    mapId="DEMO_MAP_ID"
                    defaultCenter={{ lat: 24.4912, lng: 69.0626 }}
                    defaultZoom={16}
                    gestureHandling="cooperative"
                    mapTypeControl
                    streetViewControl={false}
                    fullscreenControl
                    internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                    className="w-full h-full"
                  >
                    <MapCameraController selected={selectedLocation} />
                    {MAP_LOCATIONS.map((loc) => (
                      <VillageMarkerWithInfo
                        key={loc.id}
                        location={loc}
                        isSelected={loc.id === selectedLocation.id}
                        infoOpen={openInfoId === loc.id}
                        onSelect={handleSelect}
                        onCloseInfo={() => setOpenInfoId(null)}
                      />
                    ))}
                  </GoogleMapView>
                </APIProvider>
              ) : (
                <iframe
                  title={`Google Map showing ${selectedLocation.title}`}
                  src={`https://maps.google.com/maps?q=${selectedLocation.lat},${selectedLocation.lng}&z=16&output=embed`}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              )}
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5A6F63]">
              <span>
                Selected: <strong className="text-[#0F3B2A]">{selectedLocation.title}</strong> ({selectedLocation.coordinatesText})
              </span>
              <div className="flex items-center gap-3">
                <a
                  href={MAP_LOCATIONS[0].mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0F4C36] font-medium hover:underline"
                >
                  Main Village Google Maps Link
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
