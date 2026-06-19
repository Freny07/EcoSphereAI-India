import "leaflet/dist/leaflet.css";
import { useEffect } from "react";
import { MapContainer, TileLayer, CircleMarker, Tooltip, useMap, useMapEvents } from "react-leaflet";
import type { Map as LeafletMap } from "leaflet";
import { overlayColor, type Overlay, type Zone } from "@/lib/mockData";

interface Props {
  zones: Zone[];
  overlay: Overlay;
  onSelectZone: (z: Zone) => void;
  onMapClick: (lat: number, lng: number) => void;
  flyTarget: Zone | null;
  onMapReady: (m: LeafletMap) => void;
}

function MapEvents({ onMapClick, onMapReady }: { onMapClick: Props["onMapClick"]; onMapReady: Props["onMapReady"] }) {
  const map = useMapEvents({
    click(e) {
      const t = e.originalEvent.target as HTMLElement;
      // ignore clicks bubbled from markers
      if (t && t.closest(".leaflet-interactive") && t.tagName.toLowerCase() === "path") return;
      onMapClick(e.latlng.lat, e.latlng.lng);
    },
  });
  useEffect(() => { onMapReady(map); }, [map, onMapReady]);
  return null;
}

function FlyTo({ target }: { target: Zone | null }) {
  const map = useMap();
  useEffect(() => {
    if (target) map.flyTo([target.lat, target.lng], 7, { duration: 1.2 });
  }, [target, map]);
  return null;
}

export default function MapView({ zones, overlay, onSelectZone, onMapClick, flyTarget, onMapReady }: Props) {
  return (
    <MapContainer
      center={[22.5, 80]}
      zoom={5}
      minZoom={4}
      style={{ position: "absolute", inset: 0, background: "#0a0f1e" }}
      zoomControl={false}
      worldCopyJump
    >
      <TileLayer
        attribution='&copy; OpenStreetMap'
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
      />
      <MapEvents onMapClick={onMapClick} onMapReady={onMapReady} />
      <FlyTo target={flyTarget} />
      {zones.map(z => {
        const color = overlayColor(z, overlay);
        const pulse = z.ehi < 40;
        return (
          <CircleMarker
            key={z.id}
            center={[z.lat, z.lng]}
            radius={14}
            pathOptions={{
              color: color,
              fillColor: color,
              fillOpacity: 0.85,
              weight: 2,
              className: pulse ? "ecosphere-pulse" : "",
            }}
            eventHandlers={{
              click: (e) => {
                e.originalEvent?.stopPropagation();
                onSelectZone(z);
              },
            }}
          >
            <Tooltip direction="top" offset={[0, -8]} opacity={0.95}>
              <div className="text-xs">
                <div className="font-semibold">{z.name}</div>
                <div>EHI: {z.ehi}</div>
              </div>
            </Tooltip>
          </CircleMarker>
        );
      })}
    </MapContainer>
  );
}
