import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { AppShell } from "@/components/AppShell";
import { CommunityView } from "@/components/CommunityView";

const search = z.object({ zone: z.coerce.number().optional() });

export const Route = createFileRoute("/community")({
  validateSearch: search,
  head: () => ({ meta: [{ title: "Community — EcoSphere AI" }, { name: "description", content: "Community photo uploads from India's monitored zones." }] }),
  component: Page,
});

function Page() {
  const { zone } = Route.useSearch();
  return <AppShell><CommunityView initialZoneId={zone} /></AppShell>;
}