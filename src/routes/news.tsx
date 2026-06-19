import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { NewsView } from "@/components/NewsView";

export const Route = createFileRoute("/news")({
  head: () => ({ meta: [{ title: "News — EcoSphere AI" }, { name: "description", content: "Latest ecosystem news from across India." }] }),
  component: () => <AppShell><NewsView /></AppShell>,
});