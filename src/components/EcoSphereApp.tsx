import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import type { Map as LeafletMap } from "leaflet";
import { mockZones, makeRandomZone, type Overlay, type Zone } from "@/lib/mockData";
import { CriticalZonesSidebar } from "./CriticalZonesSidebar";
import { ZoneDetailPanel } from "./ZoneDetailPanel";
import { OverlayToggleBar } from "./OverlayToggleBar";
import { NavBar } from "./NavBar";

const MapView = lazy(() => import("./MapView"));

export function EcoSphereApp() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  const [zones, setZones] = useState<Zone[]>(mockZones);
  const [selected, setSelected] = useState<Zone | null>(null);
  const [overlay, setOverlay] = useState<Overlay>("EHI");
  const [langCode, setLangCode] = useState<string>("en-IN");
  const [flyTarget, setFlyTarget] = useState<Zone | null>(null);
  const mapRef = useRef<LeafletMap | null>(null);
  const unknownId = useRef(1000);
  const navigate = useNavigate();

  const handleSelectZone = (z: Zone) => setSelected(z);

  const handleLocate = (z: Zone) => {
    setFlyTarget({ ...z, id: z.id + Math.random() }); // force change to retrigger
    if (mapRef.current) mapRef.current.flyTo([z.lat, z.lng], 7, { duration: 1.2 });
    setSelected(z);
  };

  const handleMapClick = (lat: number, lng: number) => {
    const z = makeRandomZone(lat, lng, unknownId.current++);
    setZones(prev => [...prev, z]);
    setSelected(z);
  };

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#0a0f1e] text-slate-200 font-sans">
      <NavBar langCode={langCode} onLangChange={setLangCode} zones={zones} onViewZone={handleLocate} />

      {/* Map */}
      <div className="absolute inset-0 top-14">
        {mounted ? (
          <Suspense fallback={<div className="flex h-full items-center justify-center text-slate-500">Loading map…</div>}>
            <MapView
              zones={zones}
              overlay={overlay}
              onSelectZone={handleSelectZone}
              onMapClick={handleMapClick}
              flyTarget={flyTarget}
              onMapReady={(m) => { mapRef.current = m; }}
            />
          </Suspense>
        ) : (
          <div className="flex h-full items-center justify-center text-slate-500">Initializing EcoSphere…</div>
        )}
      </div>

      <CriticalZonesSidebar zones={zones} onLocate={handleLocate} />
      <OverlayToggleBar value={overlay} onChange={setOverlay} />
      <ZoneDetailPanel
        zone={selected}
        onClose={() => setSelected(null)}
        onViewCommunity={(z) => navigate({ to: "/community", search: { zone: z.id } as any })}
      />
    </div>
  );
}
