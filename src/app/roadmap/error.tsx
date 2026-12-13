"use client";

import { RouteErrorFallback } from "@/components/ui/RouteErrorFallback";

export default function RoadmapError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return <RouteErrorFallback error={error} reset={reset} routeLabel="2026–2030 Roadmap" />;
}
