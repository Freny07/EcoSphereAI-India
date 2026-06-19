import { createFileRoute } from "@tanstack/react-router";
import { EcoSphereApp } from "@/components/EcoSphereApp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "EcoSphere AI — Satellite Ecosystem Intelligence for India" },
      { name: "description", content: "Real-time satellite-based ecosystem health intelligence dashboard monitoring critical zones across India." },
      { property: "og:title", content: "EcoSphere AI — Satellite Ecosystem Intelligence" },
      { property: "og:description", content: "Real-time satellite-based ecosystem health intelligence dashboard for India." },
    ],
  }),
  component: Index,
});

function Index() {
  return <EcoSphereApp />;
}
