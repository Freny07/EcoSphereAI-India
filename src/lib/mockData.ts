export type RiskLevel = "HEALTHY" | "VULNERABLE" | "CRITICAL";
export type EcosystemType = "Forest" | "Wetland" | "Grassland" | "Coastal";

export interface Zone {
  id: number;
  name: string;
  lat: number;
  lng: number;
  ecosystemType: EcosystemType;
  ehi: number;
  ndvi: number;
  ndwi: number;
  lst: number;
  encroachment: number;
  riskLevel: RiskLevel;
  trend: number[];
  recommendations: string[];
  summary: string;
}

export const mockZones: Zone[] = [
  { id:1, name:"Sundarbans", lat:21.9497, lng:89.1833, ecosystemType:"Wetland", ehi:52, ndvi:0.48, ndwi:0.61, lst:31.2, encroachment:34, riskLevel:"VULNERABLE", trend:[61,58,55,54,53,52], recommendations:["Restore mangrove buffer zones along tidal channels","Enforce fishing exclusion zones during breeding season","Deploy salinity monitoring along freshwater inlets"], summary:"The Sundarbans wetland shows declining vegetation health over 6 months with rising salinity stress and moderate human encroachment along the eastern boundary." },
  { id:2, name:"Western Ghats", lat:13.0827, lng:76.5, ecosystemType:"Forest", ehi:74, ndvi:0.71, ndwi:0.44, lst:26.8, encroachment:18, riskLevel:"HEALTHY", trend:[72,73,74,75,74,74], recommendations:["Maintain wildlife corridors between fragmented patches","Monitor invasive species spread in shola grasslands","Support community-based forest protection programs"], summary:"Western Ghats forest cover remains stable with healthy NDVI readings. Minor encroachment detected on northern edges requires monitoring." },
  { id:3, name:"Aravalli Hills", lat:25.4358, lng:74.6333, ecosystemType:"Grassland", ehi:29, ndvi:0.21, ndwi:0.12, lst:38.9, encroachment:67, riskLevel:"CRITICAL", trend:[45,41,38,34,31,29], recommendations:["Immediate halt on mining operations in degraded zones","Native drought-resistant species plantation on bare slopes","Rainwater harvesting structures to combat acute water stress"], summary:"Aravalli Hills are in critical condition. Severe vegetation loss, extreme surface temperatures, and high human encroachment signal imminent ecosystem collapse risk." },
  { id:4, name:"Chilika Lake", lat:19.7167, lng:85.3167, ecosystemType:"Wetland", ehi:44, ndvi:0.33, ndwi:0.58, lst:33.1, encroachment:41, riskLevel:"VULNERABLE", trend:[55,52,49,47,45,44], recommendations:["Restore aquatic vegetation along degraded shorelines","Regulate aquaculture expansion in northern lagoon sectors","Improve freshwater inflow management from Mahanadi"], summary:"Chilika Lake shows declining water quality and shrinking aquatic vegetation. Aquaculture encroachment on the northern sector is accelerating degradation." },
  { id:5, name:"Kaziranga", lat:26.5775, lng:93.1711, ecosystemType:"Grassland", ehi:81, ndvi:0.76, ndwi:0.52, lst:28.4, encroachment:9, riskLevel:"HEALTHY", trend:[79,80,80,81,81,81], recommendations:["Maintain flood corridor access for seasonal animal movement","Continue anti-poaching patrol density in buffer zones","Monitor tea garden boundary encroachment annually"], summary:"Kaziranga remains one of India's healthiest ecosystems. Vegetation and water indicators are strong with minimal human encroachment detected." },
  { id:6, name:"Loktak Lake", lat:24.5333, lng:93.7833, ecosystemType:"Wetland", ehi:36, ndvi:0.28, ndwi:0.49, lst:30.5, encroachment:55, riskLevel:"CRITICAL", trend:[50,46,43,40,38,36], recommendations:["Remove illegal settlements from phumdis floating islands","Restore natural water level fluctuation cycles","Reduce nutrient runoff from surrounding agricultural land"], summary:"Loktak Lake is deteriorating rapidly. Encroachment on floating island ecosystems and disrupted water cycles are pushing the lake toward critical failure." },
  { id:7, name:"Rann of Kutch", lat:23.7337, lng:69.8597, ecosystemType:"Wetland", ehi:61, ndvi:0.19, ndwi:0.38, lst:41.2, encroachment:22, riskLevel:"VULNERABLE", trend:[63,62,62,61,61,61], recommendations:["Protect seasonal flamingo breeding grounds from disturbance","Monitor salt extraction operations near wildlife zones","Maintain traditional pastoral routes for migratory herders"], summary:"Rann of Kutch shows stable but warm conditions. Rising surface temperatures and salt extraction activity warrant close seasonal monitoring." },
  { id:8, name:"Jim Corbett", lat:29.5300, lng:78.7747, ecosystemType:"Forest", ehi:78, ndvi:0.69, ndwi:0.41, lst:27.3, encroachment:14, riskLevel:"HEALTHY", trend:[76,77,77,78,78,78], recommendations:["Strengthen buffer zone vegetation in southern corridor","Monitor tourist footfall impact on forest floor biodiversity","Expand riparian vegetation along Ramganga river banks"], summary:"Jim Corbett forest ecosystem is healthy with stable vegetation cover and low encroachment. Southern buffer zones need minor attention." },
  { id:9, name:"Nallamala Forest", lat:15.9129, lng:78.8359, ecosystemType:"Forest", ehi:58, ndvi:0.54, ndwi:0.31, lst:34.7, encroachment:38, riskLevel:"VULNERABLE", trend:[64,62,61,60,59,58], recommendations:["Halt mining expansion into forest core zones","Restore degraded patches with native Deccan species","Strengthen tribal community forest rights for protection"], summary:"Nallamala Forest faces mounting pressure from mining activity. Vegetation health is declining steadily and temperature stress is increasing." },
  { id:10, name:"Ganga Floodplains", lat:25.3176, lng:82.9739, ecosystemType:"Wetland", ehi:31, ndvi:0.24, ndwi:0.29, lst:36.8, encroachment:72, riskLevel:"CRITICAL", trend:[44,41,38,35,33,31], recommendations:["Restore oxbow lakes and seasonal wetlands along river bends","Enforce 200m construction-free buffer from riverbank","Rehabilitate riparian vegetation for flood absorption"], summary:"Ganga Floodplain wetlands are critically degraded. Extreme encroachment and poor water quality indicators signal urgent intervention need." },
  { id:11, name:"Thar Desert Edge", lat:27.0238, lng:70.9083, ecosystemType:"Grassland", ehi:38, ndvi:0.17, ndwi:0.09, lst:42.1, encroachment:29, riskLevel:"CRITICAL", trend:[43,42,41,40,39,38], recommendations:["Plant native desert shrubs to stabilize shifting sand dunes","Restore traditional johad water harvesting systems","Reduce overgrazing pressure through rotational pasture management"], summary:"Thar Desert edge zones show accelerating desertification. Extremely low vegetation and water indices with rising temperatures indicate critical stress." },
  { id:12, name:"Deccan Plateau", lat:17.3850, lng:76.8496, ecosystemType:"Grassland", ehi:55, ndvi:0.41, ndwi:0.22, lst:35.4, encroachment:44, riskLevel:"VULNERABLE", trend:[59,58,57,56,55,55], recommendations:["Restore seasonal tank irrigation systems for groundwater recharge","Protect remnant grassland patches from agricultural conversion","Introduce drought-resistant crop varieties to reduce pressure"], summary:"Deccan Plateau grasslands face moderate stress from agriculture expansion and water scarcity. Gradual NDVI decline over 6 months signals growing vulnerability." },
  { id:13, name:"Brahmaputra Floodplains", lat:26.1445, lng:91.7362, ecosystemType:"Wetland", ehi:63, ndvi:0.58, ndwi:0.66, lst:29.1, encroachment:27, riskLevel:"VULNERABLE", trend:[66,65,64,64,63,63], recommendations:["Strengthen embankments to prevent uncontrolled flooding of farmland","Restore beels and seasonal wetlands in char island areas","Monitor sand mining activity on river banks"], summary:"Brahmaputra Floodplains maintain reasonable health but encroachment and sand mining are creating localized degradation hotspots." },
  { id:14, name:"Coromandel Coast", lat:11.1271, lng:79.9181, ecosystemType:"Coastal", ehi:47, ndvi:0.38, ndwi:0.53, lst:32.6, encroachment:49, riskLevel:"VULNERABLE", trend:[54,52,51,49,48,47], recommendations:["Restore coastal casuarina and mangrove vegetation as storm buffers","Regulate sand mining and coastal construction in erosion-prone zones","Establish community-managed marine protected areas"], summary:"Coromandel Coast shows steady coastal vegetation decline and rising encroachment. Storm vulnerability is increasing as natural buffers are removed." },
  { id:15, name:"Andaman Forest", lat:11.7401, lng:92.6586, ecosystemType:"Forest", ehi:88, ndvi:0.84, ndwi:0.57, lst:27.9, encroachment:6, riskLevel:"HEALTHY", trend:[87,87,88,88,88,88], recommendations:["Maintain strict no-development zones around tribal reserves","Monitor illegal logging activity via satellite patrol alerts","Protect coral reef ecosystems from anchor damage around islands"], summary:"Andaman Forest is India's healthiest monitored ecosystem. Pristine vegetation, low encroachment, and stable indicators across all metrics." }
];

export type Overlay = "NDVI" | "NDWI" | "LST" | "Risk" | "EHI";

export function ehiColor(ehi: number): string {
  if (ehi > 70) return "#22c55e";
  if (ehi >= 40) return "#eab308";
  return "#ef4444";
}

export function ecosystemColor(t: EcosystemType): string {
  switch (t) {
    case "Forest": return "#22c55e";
    case "Wetland": return "#3b82f6";
    case "Grassland": return "#f59e0b";
    case "Coastal": return "#06b6d4";
  }
}

export function riskColor(r: RiskLevel): string {
  if (r === "HEALTHY") return "#22c55e";
  if (r === "VULNERABLE") return "#f59e0b";
  return "#ef4444";
}

function lerp(a: number, b: number, t: number) { return a + (b - a) * t; }
function rgb(r: number, g: number, b: number) { return `rgb(${r|0}, ${g|0}, ${b|0})`; }

export function overlayColor(zone: Zone, overlay: Overlay): string {
  switch (overlay) {
    case "NDVI": {
      const t = Math.max(0, Math.min(1, zone.ndvi));
      return rgb(lerp(239, 34, t), lerp(68, 197, t), lerp(68, 94, t));
    }
    case "NDWI": {
      const t = Math.max(0, Math.min(1, zone.ndwi));
      return rgb(lerp(120, 59, t), lerp(72, 130, t), lerp(40, 246, t));
    }
    case "LST": {
      const t = Math.max(0, Math.min(1, (zone.lst - 25) / 20));
      return rgb(lerp(59, 239, t), lerp(130, 68, t), lerp(246, 68, t));
    }
    case "Risk": return riskColor(zone.riskLevel);
    case "EHI":
    default: return ehiColor(zone.ehi);
  }
}

export function makeRandomZone(lat: number, lng: number, id: number): Zone {
  const types: EcosystemType[] = ["Forest", "Wetland", "Grassland", "Coastal"];
  const ecosystemType = types[Math.floor(Math.random() * types.length)];
  const ehi = Math.floor(20 + Math.random() * 70);
  const riskLevel: RiskLevel = ehi > 70 ? "HEALTHY" : ehi >= 40 ? "VULNERABLE" : "CRITICAL";
  const trend = Array.from({ length: 6 }, (_, i) => Math.max(10, Math.min(95, ehi + Math.round((Math.random() - 0.5) * 10) + (5 - i))));
  return {
    id,
    name: "Unknown Zone",
    lat, lng,
    ecosystemType,
    ehi,
    ndvi: +(Math.random() * 0.9 + 0.05).toFixed(2),
    ndwi: +(Math.random() * 0.8 + 0.05).toFixed(2),
    lst: +(25 + Math.random() * 18).toFixed(1),
    encroachment: Math.floor(Math.random() * 80),
    riskLevel,
    trend,
    recommendations: [
      "Conduct on-ground biodiversity survey for baseline assessment",
      "Engage local community in monitoring and stewardship",
      "Schedule follow-up satellite analysis within 30 days",
    ],
    summary: `Preliminary satellite analysis for this ${ecosystemType.toLowerCase()} zone indicates a ${riskLevel.toLowerCase()} ecosystem condition with EHI score ${ehi}. Further ground-truth verification recommended.`,
  };
}

export const LANGUAGES = ["English", "Hindi", "Tamil", "Telugu", "Gujarati", "Odia"] as const;
export type Language = typeof LANGUAGES[number];

export const OVERLAYS: Overlay[] = ["NDVI", "NDWI", "LST", "Risk", "EHI"];
