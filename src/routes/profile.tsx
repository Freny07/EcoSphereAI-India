import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { ProfileView } from "@/components/ProfileView";

export const Route = createFileRoute("/profile")({
  head: () => ({ meta: [{ title: "Profile — EcoSphere AI" }] }),
  component: () => <AppShell><ProfileView /></AppShell>,
});