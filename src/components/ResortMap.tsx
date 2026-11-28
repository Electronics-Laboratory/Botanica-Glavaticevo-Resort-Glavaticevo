import React, { useCallback, useState } from 'react';
import {
  APIProvider,
  APILoadingStatus,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  useApiLoadingStatus,
  useMap,
} from '@vis.gl/react-google-maps';
import { Layers, MapPin } from 'lucide-react';

export interface VillaLocation {
  id: number;
  lat: number;
  lng: number;
  label: string;
  elevation: string;
  setting: string;
}

// Glavaticevo valley coordinates (Konjic, Bosnia & Herzegovina)
export const GLAVATICEVO_CENTER = { lat: 43.4936, lng: 18.1256 };

export const VILLA_LOCATIONS: VillaLocation[] = [
  { id: 1, lat: 43.4940, lng: 18.1260, label: 'Villa I — Pine Ridge', elevation: '465 m', setting: 'Native Black Pine Canopy' },
  { id: 2, lat: 43.4935, lng: 18.1275, label: 'Villa II — Emerald Shore', elevation: '412 m', setting: 'Upper Neretva Riverbank' },
  { id: 3, lat: 43.4928, lng: 18.1245, label: 'Villa III — The Gorge', elevation: '448 m', setting: 'Limestone Canyon Overlook' },
  { id: 4, lat: 43.4950, lng: 18.1235, label: 'Villa IV — Alpine Crest', elevation: '510 m', setting: 'High Mountain Meadow' },
  { id: 5, lat: 43.4922, lng: 18.1220, label: 'Villa V — Mist Valley', elevation: '430 m', setting: 'Morning Canyon Mist Terrace' },
  { id: 6, lat: 43.4945, lng: 18.1285, label: 'Villa VI — Zen Rock', elevation: '455 m', setting: 'Stećci Clearing Sanctuary' },
  { id: 7, lat: 43.4915, lng: 18.1265, label: 'Villa VII — Floral Basin', elevation: '422 m', setting: 'Endemic Botanical Reserve' },
  { id: 8, lat: 43.4955, lng: 18.1255, label: 'Villa VIII — Sky Canopy', elevation: '528 m', setting: 'Panoramic Valley Summit' },
];

type MapViewType = 'terrain' | 'satellite' | 'hybrid';

interface VillaMarkerProps {
  villa: VillaLocation;
  isSelected: boolean;
  onSelect: (villa: VillaLocation, marker: google.maps.marker.AdvancedMarkerElement | null) => void;
}

const VillaMarker: React.FC<VillaMarkerProps> = ({
  villa,
  isSelected,
  onSelect,
}) => {
  const [markerInstance, setMarkerInstance] =
    useState<google.maps.marker.AdvancedMarkerElement | null>(null);

  const markerRef = useCallback((m: google.maps.marker.AdvancedMarkerElement | null) => {
    setMarkerInstance(m);
  }, []);

  return (
    <AdvancedMarker
      ref={markerRef}
      position={{ lat: villa.lat, lng: villa.lng }}
      title={villa.label}
      onClick={() => onSelect(villa, markerInstance)}
    >
      <div className="relative group cursor-pointer">
        <div
          className={`absolute inset-0 bg-emerald-500 blur-sm rounded-full transition-opacity ${
            isSelected ? 'opacity-100 scale-125' : 'opacity-50 group-hover:opacity-100'
          }`}
        />
        <div
          className={`relative w-6 h-6 border-2 rounded-full flex items-center justify-center transition-transform ${
            isSelected
              ? 'bg-white border-emerald-400 scale-110'
              : 'bg-emerald-500 border-white group-hover:scale-110'
          }`}
        >
          <span className="text-[9px] font-bold text-black">{villa.id}</span>
        </div>
        <div className="absolute top-7 left-1/2 -translate-x-1/2 whitespace-nowrap bg-black/85 backdrop-blur px-2.5 py-1 rounded text-[11px] text-emerald-300 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-emerald-500/20">
          {villa.label}
        </div>
      </div>
    </AdvancedMarker>
  );
};

function MapController({
  selectedVilla,
}: {
  selectedVilla: VillaLocation | null;
}) {
  const map = useMap();

  React.useEffect(() => {
    if (map && selectedVilla) {
      map.panTo({ lat: selectedVilla.lat, lng: selectedVilla.lng });
    }
  }, [map, selectedVilla]);

  return null;
}

function MapStatusOverlay() {
  const status = useApiLoadingStatus();

  if (status === APILoadingStatus.AUTH_FAILURE || status === APILoadingStatus.FAILED) {
    return (
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-zinc-900/95 p-8 text-center">
        <MapPin className="w-10 h-10 text-emerald-400/70 mb-4" />
        <h4 className="text-xl font-serif text-white mb-2">Interactive Map Unavailable</h4>
        <p className="text-sm text-white/60 max-w-md leading-relaxed">
          Unable to load map tiles for Glavaticevo Valley. Please check your network connection or Google Maps API configuration.
        </p>
      </div>
    );
  }

  return null;
}

export function ResortMap({
  selectedVillaId,
  onSelectVilla,
}: {
  selectedVillaId: number | null;
  onSelectVilla: (id: number | null) => void;
}) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';
  const [mapType, setMapType] = useState<MapViewType>('terrain');
  const [activeMarker, setActiveMarker] =
    useState<google.maps.marker.AdvancedMarkerElement | null>(null);

  const selectedVilla = VILLA_LOCATIONS.find((v) => v.id === selectedVillaId) ?? null;

  const handleMarkerSelect = useCallback(
    (villa: VillaLocation, marker: google.maps.marker.AdvancedMarkerElement | null) => {
      onSelectVilla(villa.id);
      setActiveMarker(marker);
    },
    [onSelectVilla]
  );

  if (!apiKey) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-900 p-8 text-center">
        <MapPin className="w-10 h-10 text-emerald-400/70 mb-4" />
        <h4 className="text-xl font-serif text-white mb-2">Interactive Map Unavailable</h4>
        <p className="text-sm text-white/60 max-w-md leading-relaxed">
          Google Maps API key is not configured for this environment. Please enable Google Maps to explore the eight villa coordinates in Glavaticevo Valley.
        </p>
      </div>
    );
  }

  return (
    <APIProvider apiKey={apiKey} libraries={['marker']} language="en" region="BA">
      <div className="relative w-full h-full">
        <MapStatusOverlay />

        {/* Map View Type Switcher */}
        <div className="absolute top-4 right-4 z-10 flex items-center gap-1 bg-zinc-950/85 backdrop-blur-md p-1 rounded border border-white/10">
          <Layers className="w-3.5 h-3.5 text-emerald-400 mx-2" />
          {(['terrain', 'satellite', 'hybrid'] as const).map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setMapType(type)}
              className={`px-3 py-1.5 text-[10px] font-display uppercase tracking-widest rounded transition-colors cursor-pointer ${
                mapType === type
                  ? 'bg-emerald-500 text-black font-semibold'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        <GoogleMap
          defaultCenter={GLAVATICEVO_CENTER}
          defaultZoom={15}
          mapId="DEMO_MAP_ID"
          mapTypeId={mapType}
          gestureHandling="greedy"
          disableDefaultUI={true}
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          style={{ width: '100%', height: '100%' }}
        >
          <MapController selectedVilla={selectedVilla} />

          {VILLA_LOCATIONS.map((villa) => (
            <VillaMarker
              key={villa.id}
              villa={villa}
              isSelected={selectedVillaId === villa.id}
              onSelect={handleMarkerSelect}
            />
          ))}

          {selectedVilla && activeMarker && (
            <InfoWindow
              anchor={activeMarker}
              onCloseClick={() => {
                onSelectVilla(null);
                setActiveMarker(null);
              }}
            >
              <div className="text-zinc-900 p-1 min-w-[180px]">
                <p className="font-serif font-bold text-sm text-emerald-900">{selectedVilla.label}</p>
                <p className="text-xs text-zinc-600 mt-1">{selectedVilla.setting}</p>
                <p className="text-[11px] font-medium text-emerald-700 mt-1">
                  Elevation: {selectedVilla.elevation}
                </p>
              </div>
            </InfoWindow>
          )}
        </GoogleMap>
      </div>
    </APIProvider>
  );
}
