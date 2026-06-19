import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { DashboardView } from "@/components/DashboardView";

export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — EcoSphere AI" }, { name: "description", content: "Analytics dashboard for India's monitored ecosystems." }] }),
  component: () => <AppShell><DashboardView /></AppShell>,
});